# recipe-app

Food recipes product from Lab 1. Lab 2 joins Spring Boot to the same domain types. Lab 3 adds tests, a hand-written PostgreSQL schema and a JDBC repository. The JDBC repository is now replaced by JPA (Hibernate), and the schema is applied by Flyway.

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
- `config` — Spring configuration (`Application`, `@Bean` definition chain in `RecipeRulesConfig`) and the services: `RecipeService` (status moves, notifies on publish) and `RecipeRegistrationService` (`@Transactional`, turns a duplicate key into `DuplicateRecipe`).
- `persistence` — JPA layer: `RecipeEntity` (`@Entity` mapped to the `recipe` table, status stored as text via `@Enumerated(STRING)`), `RecipeRepository` (Spring Data `JpaRepository` with `countByBusinessKey` / `findByBusinessKey`) and `JpaConfig` (entity and repository scanning). JPA annotations stay here, never in `domain`.
- `client` — `LoggingRecipeNotifier`, the current adapter for the `RecipeNotifier` port (logs only; the real HTTP call is Lab 6), and `DownstreamProperties` (`app.downstream.base-url` + `timeout`, bound from yaml).
- `dto` — Vendor payload mapping (`VendorRecipeStatusDto`) converting external status representations to domain `RecipeStatus`.
- `handler` — REST adapter: `RecipeController`, the JSON records (`CreateRecipeRequest`, `RecipeResponse`, `ErrorResponse`) and `ApiExceptionHandler`, which is the only place that knows HTTP status codes.

## REST API

| Call | Success | Failures |
| :--- | :--- | :--- |
| `POST /api/v1/recipes` body `{"businessKey":"RC-1042","title":"Pancakes"}` | **201**, `Location: /api/v1/recipes/{id}`, body `id`, `businessKey`, `status`, `title` | **400** `VALIDATION`, **409** `DUPLICATE`, **415** `UNSUPPORTED` |
| `GET /api/v1/recipes/{id}` (`id` is the UUID) | **200**, same body | **400** `VALIDATION` (`id must be a UUID`), **404** `NOT_FOUND` |

Every failure body is `{"code", "message", "correlationId"}`. `X-Correlation-Id` from the caller is echoed; otherwise a new one is minted. Unmapped errors are **500** `INTERNAL` with `unexpected error`. Stack traces and exception names never reach the client.

A second `POST` of the same business key is **409** and the row count for that key stays **1**.

Contract: `/swagger-ui.html` (spec at `/v3/api-docs`).

## Configuration and Profiles

| File | Holds |
| :--- | :--- |
| `application.yaml` | Shared: JPA `validate`, Flyway, error-leak settings, actuator exposure. `spring.profiles.default: dev`. No password. |
| `application-dev.yaml` | Laptop: PostgreSQL `localhost:5432/css` (`css`/`css`), downstream `http://localhost:9090`, timeout `2s`. |
| `application-prod.yaml` | Reads `CSS_DB_URL`, `CSS_DB_USER`, `CSS_DB_PASSWORD`, `CSS_DOWNSTREAM_URL`. No default secret. Activate with `SPRING_PROFILES_ACTIVE=prod`. |

Actuator exposes only `health` (200, `UP`, no details) and `info` (product name). `env`, `beans`, `heapdump` and `shutdown` are 404.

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
