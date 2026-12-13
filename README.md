# recipe-app

Food recipes product from Lab 1. Lab 2 joins Spring Boot to the same domain types. Lab 3 adds tests, a hand-written PostgreSQL schema and a JDBC repository. The JDBC repository is now replaced by JPA (Hibernate), and the schema is applied by Flyway. Lab 5 adds Spring Security: a login that issues a JWT, a filter chain, 401/403 as the error record, a locked `approve` action and an auth page at `/`.

## Package Architecture Diagram

```
  dto             client               handler            persistence        config
  (JSON later)    LoggingRecipe-       RecipeController   RecipeEntity       Application
                  Notifier             ApiException-      RecipeRepository   RecipeService
                  DownstreamProperties   Handler          (JPA)
                                       request/response/                     RecipeRegistrationService
                                       error records
       \               \                   |                /                    |
        \               \                  |               /             injects Rule,
         \               \                 |              /              RecipeNotifier,
                                  domain                                 RecipeRepository
           Recipe   RecipeId   RecipeStatus   RecipePolicy
           DuplicateRecipe   RecipeNotFound
           Rule + TransitionRule + RejectedStopRule
           RecipeNotifier (outbound port)
                (no Spring, no java.sql, no jakarta.validation)
```

Arrows point **inward**. Domain never imports `org.springframework`, `java.sql` or `jakarta.validation`. HTTP is an adapter in `handler`.

## Package Responsibilities

- `domain` — Recipe entity types (`RecipeId`, `RecipeStatus`, `RecipeAccount`, `RecipeSaved`), business policy (`RecipePolicy`), invariant rules (`Rule`, `TransitionRule`, `RejectedStopRule`), the `DuplicateRecipe` domain error and the `RecipeNotifier` outbound port. Pure Java, zero framework imports.
- `config` — Spring configuration (`Application`, `@Bean` definition chain in `RecipeRulesConfig`, `SecurityConfig` filter chain, `JwtConfig` decoder, `MethodSecurityConfig`, dev-only `DevSecurityConfig`) and the services: `RecipeService` (status moves, notifies on publish) and `RecipeRegistrationService` (`@Transactional`, turns a duplicate key into `DuplicateRecipe`).
- `persistence` — JPA layer: `RecipeEntity` (`@Entity` mapped to the `recipe` table, status stored as text via `@Enumerated(STRING)`), `RecipeRepository` (Spring Data `JpaRepository` with `countByBusinessKey` / `findByBusinessKey`) and `JpaConfig` (entity and repository scanning). JPA annotations stay here, never in `domain`.
- `client` — `LoggingRecipeNotifier`, the current adapter for the `RecipeNotifier` port (logs only; the real HTTP call is Lab 6), and `DownstreamProperties` (`app.downstream.base-url` + `timeout`, bound from yaml).
- `dto` — Vendor payload mapping (`VendorRecipeStatusDto`) converting external status representations to domain `RecipeStatus`.
- `security` — `JwtProperties` (`app.jwt.*`, rejects a secret shorter than 32 bytes), `TokenService` (signs the HS256 token), and the 401/403 writers used inside the filter chain.
- `handler` — REST adapter: `RecipeController`, the JSON records (`CreateRecipeRequest`, `RecipeResponse`, `ErrorResponse`) and `ApiExceptionHandler`, which is the only place that knows HTTP status codes.

## REST API

| Call | Success | Failures |
| :--- | :--- | :--- |
| `POST /api/v1/recipes` body `{"businessKey":"RC-1042","title":"Pancakes"}` | **201**, `Location: /api/v1/recipes/{id}`, body `id`, `businessKey`, `status`, `title` | **400** `VALIDATION`, **409** `DUPLICATE`, **415** `UNSUPPORTED` |
| `GET /api/v1/recipes/{id}` (`id` is the UUID) | **200**, same body | **400** `VALIDATION` (`id must be a UUID`), **404** `NOT_FOUND` |

Every failure body is `{"code", "message", "correlationId"}`. `X-Correlation-Id` from the caller is echoed; otherwise a new one is minted. Unmapped errors are **500** `INTERNAL` with `unexpected error`. Stack traces and exception names never reach the client.

A second `POST` of the same business key is **409** and the row count for that key stays **1**.

Lab 5 additions (all except login need `Authorization: Bearer <token>`):

| Call | Success | Failures |
| :--- | :--- | :--- |
| `POST /api/v1/auth/login` body `{"email","password"}` | **200** `accessToken`, `tokenType` = `Bearer`, `expiresIn` = `900` | **400** `VALIDATION`, **401** `UNAUTHENTICATED` / `bad email or password` |
| `POST /api/v1/auth/register` body `{"email","password"}` | **201** `email`, `role` = `JUNIOR` (row in `app_user`, email in lower case, BCrypt hash) | **400** `VALIDATION`, **409** `DUPLICATE` / `email already registered` |
| `GET /api/me` | **200** `email`, `authorities` (from the token) | **401** |
| `POST /api/v1/recipes/{id}/submit` (DRAFT to MODERATION, both roles) | **200**, new status | **401**, **404**, **409** `ILLEGAL_TRANSITION` |
| `POST /api/v1/recipes/{id}/approve` (**locked**, MODERATION to PUBLISHED) | **200**, new status | **401**, **403** `FORBIDDEN`, **404**, **409** `ILLEGAL_TRANSITION` |

Contract: `/swagger-ui.html` (spec at `/v3/api-docs`), open without a token.

## Security rules (Lab 5)

Two roles: `JUNIOR` and `SENIOR`. The locked action is `approve` (publishing a recipe notifies the downstream system).

| Action | JUNIOR | SENIOR | No token |
| :--- | :---: | :---: | :---: |
| `POST /api/v1/auth/login` | anyone | anyone | allowed |
| `POST /api/v1/auth/register` (new account is always JUNIOR) | anyone | anyone | allowed |
| Create and read a recipe, `submit` | yes | yes | **401** |
| **Locked:** `POST /api/v1/recipes/{id}/approve` | **403** | yes | **401** |
| `GET /api/me` | yes | yes | **401** |
| `GET /actuator/health` | anyone | anyone | allowed |
| springdoc UI and `/v3/api-docs/**` | anyone | anyone | allowed |
| The auth page `/`, `/index.html`, `/styles.css`, `/app.js` | anyone | anyone | allowed |
| Anything else (including `/actuator/info`, `env`, `heapdump`) | **403** | **403** | **401** |

Chain order in `SecurityConfig` follows this table; the first match wins: login, health, page, springdoc, **approve (SENIOR)**, `/api/v1/**` + `/api/me` (both roles), `denyAll`. CSRF off, stateless, no form login, no HTTP Basic.

- **Token:** HS256, `iss` = `recipe-app`, claims `sub`, `iat`, `exp` (15 minutes), `roles` (names without `ROLE_`). The token holds no password and no personal data. A token with another `iss`, a wrong signature or an expired `exp` is **401**.
- **401 / 403** are written inside the filter chain (`RestAuthenticationEntryPoint`, `RestAccessDeniedHandler`) as `{code, message, correlationId}`: `UNAUTHENTICATED` / `valid token required` and `FORBIDDEN` / `not allowed for your role`. `X-Correlation-Id` is echoed or minted.
- **Bad login:** unknown email and wrong password are the same **401** `bad email or password`.
- **Locked action:** the controller passes `Authentication.getName()` to `RecipeService.approve`, which also has `@PreAuthorize("hasRole('SENIOR')")`. Domain policy (`RecipePolicy`) stays plain Java. If the policy forbids the move (e.g. DRAFT to PUBLISHED) the answer is **409** `ILLEGAL_TRANSITION` and the row does not change.
- **Passwords:** BCrypt through `PasswordEncoderFactories.createDelegatingPasswordEncoder()`. Two in-memory users exist only on the `dev` profile (`junior` / `juniorPass123`, `senior` / `seniorPass123`). No user table.
- **Secret:** `app.jwt.secret` in `application-dev.yaml` (classroom value); `${CSS_JWT_SECRET}` in `application-prod.yaml`, no default; none in `application.yaml` or Java. Shorter than 32 bytes fails at startup.

## Auth page

`mvn spring-boot:run`, then open <http://localhost:8080/>. The page (`src/main/resources/static/`) is served by the same process. Path: wrong password (401 text) → log in as `junior` → create, submit → **Approve** shows 403 and the status unchanged → log out → log in as `senior` → **Approve** succeeds (PUBLISHED) → log out → **Read** shows 401. The token lives in a JavaScript variable only (not in the URL, `localStorage` or the page).

## Configuration and Profiles

| File | Holds |
| :--- | :--- |
| `application.yaml` | Shared: JPA `validate`, Flyway, error-leak settings, actuator exposure. `spring.profiles.default: dev`. No password. |
| `application-dev.yaml` | Laptop: PostgreSQL `localhost:5432/css` (`css`/`css`), downstream `http://localhost:9090`, timeout `2s`, `app.jwt.secret` (classroom value, 32+ chars). |
| `application-prod.yaml` | Reads `CSS_DB_URL`, `CSS_DB_USER`, `CSS_DB_PASSWORD`, `CSS_DOWNSTREAM_URL`, `CSS_JWT_SECRET`. No default secret. Activate with `SPRING_PROFILES_ACTIVE=prod`. |

Actuator exposes only `health` (200, `UP`, no details, no token needed). Every other `/actuator/**` path is closed by the filter chain: 401 without a token, 403 with one.

## Recipe Status Lifecycle

| From | To | Allowed | Reason |
| :--- | :--- | :---: | :--- |
| `DRAFT` | `MODERATION` | Yes | Recipe submitted for review. |
| `MODERATION` | `PUBLISHED` | Yes | Recipe approved and made public. |
| `PUBLISHED` | `DRAFT` | No | Public recipes cannot silently revert to drafts. |
| `REJECTED` | * | No | Rejected recipes cannot change status directly (enforced by `RejectedStopRule`). |

The database `CHECK` lists exactly these four statuses.

## Database

The table is written by hand as a Flyway migration in [`src/main/resources/db/migration/V1__create_recipe_table.sql`](src/main/resources/db/migration/V1__create_recipe_table.sql). Flyway applies it on startup and records it in `flyway_schema_history`. Hibernate does not create tables: `spring.jpa.hibernate.ddl-auto=validate` only checks that `RecipeEntity` matches the table. A schema change is a new file (`V2__...sql`); never edit an applied migration.

| Column | Meaning |
| :--- | :--- |
| `id` | Surrogate key, the UUID from `RecipeId.newId()`. |
| `business_key` | The human number, e.g. `RC-1042`. `NOT NULL UNIQUE`. Blank keys are rejected in Java. |
| `status` | Text plus `CHECK` on the four statuses above. |
| `title` | Recipe title. |
| `created_at` | Set by the database. |

Transactions:

- `insertTwice("RC-1042")` is one transaction. The second `INSERT` fails, `DuplicateRecipe` is thrown, everything rolls back: count is **0**.
- `register(...)` is one transaction per call. A second `register` of the same key throws `DuplicateRecipe` and the first row stays: count is **1**.

## Build and Run

Requires JDK 21+ and Docker (or a local PostgreSQL with database/user/password `css`).

Start PostgreSQL only (the app itself is not containerised):
```bash
docker compose up -d
```

If your database still has the old Lab 3 `recipe` table, Flyway refuses to start ("non-empty schema ... no schema history table"). Reset the local database once:
```bash
docker compose down -v
docker compose up -d
```

Run verification and tests (Flyway creates the table; each test empties it first):
```bash
mvn -q verify
```

Run the Spring Boot application:
```bash
mvn spring-boot:run
```

If port 5432 is already used on your machine, run PostgreSQL on another port and override the URL, e.g. `SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5433/css mvn -q verify`.
## Downstream (Lab 6)

**Call:** `POST {app.downstream.base-url}/notifications` with `{"event":"RECIPE_PUBLISHED","recipeId":"<uuid>"}` (no title, no personal data). Made by `HttpRecipeNotifier` through a `RestClient` built from `DownstreamProperties`; connect and read timeout are that one `Duration` (`timeout: 2s` in `application-dev.yaml`; the test uses 200ms in code only). The POST is attempted **once**: no retry. There is no read to retry.

**It is a side effect after commit, not a required check.** `approve` commits `MODERATION -> PUBLISHED` first, then notifies. A timeout therefore **does not fail** the action:

| | Required call (budget, HR) | **Side effect after commit (this product: publish notification)** |
| --- | --- | --- |
| When | Before the status change | **After the row has committed** |
| Timeout or 5xx | 503 `DOWNSTREAM`, row unchanged | **`approve` answers 200. The row stays `PUBLISHED`.** |
| What we log | `correlationId` and the domain error | **`correlationId` (from the log pattern) and that the notifier failed** |
| Second time | Do not call again if the status already moved | **A second `approve` finds `PUBLISHED`, returns it with 200 and does not call downstream again** |

| Downstream answer | Domain exception | Effect on `approve` |
| --- | --- | --- |
| 2xx in time | none | 200, `PUBLISHED` |
| Timeout, connection refused, 429, 5xx | `DownstreamUnavailable` | caught and logged, **200, `PUBLISHED`** |
| 400, 401, 404, 409 (other 4xx) | `DownstreamRejected` | caught and logged, **200, `PUBLISHED`** |

Both exceptions live in `domain` and have no Spring import. `503 DOWNSTREAM` and `422 DOWNSTREAM_REJECTED` are **not** part of `approve`: springdoc lists only 200, 401, 403, 404, 409 for it. Tests: `DownstreamClientTest` (real `127.0.0.1` socket, 1 s sleep, 200 ms client; 503 and 400 mocks count exactly 1 request), `RecipeServiceTest` (notifier runs after the transaction ends; failures keep `PUBLISHED`; second call does not hit the client), `ApproveDownstreamApiTest` (same with PostgreSQL).

## Docker and CI (Lab 6)

PostgreSQL runs on the host (classroom database `css`). Inside the container `localhost` is the container, so the host is `host.docker.internal`. Image name: `recipe-app:local`.

```text
docker build -t recipe-app:local .
docker run --rm -p 8080:8080 ^
  -e SPRING_PROFILES_ACTIVE=prod ^
  -e CSS_DB_URL=jdbc:postgresql://host.docker.internal:5432/css ^
  -e CSS_DB_USER=css ^
  -e CSS_DB_PASSWORD=css ^
  -e CSS_JWT_SECRET=<32+ characters, the dev secret is fine here> ^
  -e APP_DOWNSTREAM_BASEURL=http://host.docker.internal:9090 ^
  recipe-app:local
```

(On Linux/macOS replace `^` with `\`.) Then `GET http://localhost:8080/actuator/health` is **200** `{"status":"UP"}` and `GET http://localhost:8080/actuator/env` is **404** (`heapdump` and `metrics` too). The image is a JRE and one jar, runs as user `app`, and holds no secret. No public URL.

GitHub Actions (`.github/workflows/ci.yml`) runs `mvn -B -ntp verify` on every push and pull request against Postgres 16 with the `dev` profile.

CD after a green build: the `image` job runs only when `verify` is green and only on a push to `main`. It builds this Dockerfile and pushes `ghcr.io/<owner>/<repo>:<commit sha>` and `:latest` to GitHub Container Registry with the workflow's own `GITHUB_TOKEN` (`packages: write` for that job only). A red build publishes nothing. The same image runs everywhere; only the environment variables differ. There is no deploy job and no public URL.

Green verify run: **TODO paste the Actions run URL here** (`https://github.com/<owner>/<repo>/actions/runs/<id>`).

After the local health check and the green run the project is frozen (see `CHANGELOG.md`): bug fixes only until the defense.

## React frontend integration

The Figma-generated React application is in `frontend/code`. It uses React Router, Axios and the existing beige/brown visual system.

Start PostgreSQL and the backend:

```bash
docker compose up -d postgres
mvn spring-boot:run
```

Start the frontend in a separate terminal:

```bash
cd frontend/code
npm install
npm run dev
```

Create `frontend/code/.env.local` for a different backend URL:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Frontend API modules are centralized in `frontend/code/src/services/api.js`. Authentication stores the Bearer token and restores the current user from the `/api/me` response. Public recipe listings are read from the Spring Boot API; saved recipes and profile data come from authenticated endpoints.

Additional recipe and profile endpoints:

| Call | Access |
| :--- | :--- |
| `GET /api/v1/recipes` | Public published recipes, with `search`, `category`, `page`, `size` parameters |
| `GET /api/v1/recipes/{id}` | Public recipe details |
| `GET /api/v1/recipes/my` | Authenticated current user's recipes |
| `GET /api/v1/recipes/pending` | SENIOR moderation queue |
| `POST /api/v1/saved-recipes/{id}` | Save a published recipe |
| `DELETE /api/v1/saved-recipes/{id}` | Remove a saved recipe |
| `GET /api/v1/saved-recipes` | Authenticated user's saved recipes |
| `GET /api/v1/profile` | Authenticated user's profile, own/pending/published/saved recipes |

Build and verification:

```bash
mvn -q test
cd frontend/code
npm run build
```
