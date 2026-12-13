# Production failures

Each entry: symptom, cause, how we found it, fix, prevention.

## INC-1: the application did not start after a merge

| | |
| --- | --- |
| Symptom | After the Lab 6 merges every full test failed with `Failed to load ApplicationContext`; `mvn spring-boot:run` stopped at startup. Health was never `UP`. |
| Cause | `NoUniqueBeanDefinitionException`: two `@Component` beans implemented `RecipeNotifier` - the old `LoggingRecipeNotifier` and the new `HttpRecipeNotifier`. Spring could not choose one for `RecipeService`. |
| How found | `mvn -q verify`, then the first `Caused by` in `target/surefire-reports/*ApplicationTests.txt`. |
| Fix | Deleted `LoggingRecipeNotifier`; the port has exactly one adapter. `mvn verify` green again. |
| Prevention | CI runs `mvn -B -ntp verify` on every push and pull request, so a red build is visible before merge. `ApplicationTests.contextLoads` fails on exactly this error. The image job publishes only after `verify` is green. |

## INC-2: the database container exited at startup

| | |
| --- | --- |
| Symptom | After `compose.yaml` moved from `postgres:17` to `postgres:16` the container exited at once; every database test failed with `Connection to localhost:5432 refused`. |
| Cause | `database files are incompatible with server`: the data volume was initialised by PostgreSQL 17. A major version cannot open newer data files. |
| How found | `docker compose logs postgres`. |
| Fix | Local only: `docker compose down -v`, `docker compose up -d`; Flyway rebuilt `V1` and `V2`, the dev profile re-seeded its users. |
| Prevention | Local and CI use the same version (16). A real database changes major version only with dump and restore, never by switching the image. |

## Failing fast by design: a missing or short secret

If the `prod` profile starts without `CSS_JWT_SECRET`, or with one shorter than 32 bytes, `JwtProperties` throws and the application refuses to start. A failed deploy is visible at once; an application that runs with a weak token key is not.

## Not a failure by design: the downstream is down

A timeout, 429 or 5xx from `POST /notifications` does not fail `approve`: the row is committed first, the call is a side effect after commit. The answer is 200 `PUBLISHED` and one log line with the correlation id says the notifier failed. See `docs/ARCHITECTURE.md`, "Decision: notify after commit".
