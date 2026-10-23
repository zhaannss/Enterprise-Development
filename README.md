# recipe-app

Food recipes product from Lab 1. Lab 2 joins Spring Boot to the same domain types. Lab 3 adds tests, a hand-written PostgreSQL schema and a JDBC repository. The JDBC repository is now replaced by JPA (Hibernate), and the schema is applied by Flyway.

## Package Architecture Diagram

```
  dto             client               handler          persistence        config
  (JSON later)    LoggingRecipe-       (HTTP week 9)    RecipeEntity       Application
                  Notifier                              RecipeRepository   RecipeService
                                                        (JPA)
                                                                           RecipeRegistrationService
       \               \                   |                /                    |
        \               \                  |               /             injects Rule,
         \               \                 |              /              RecipeNotifier,
                                  domain                                 RecipeRepository
           RecipeId   RecipeStatus   RecipePolicy   DuplicateRecipe
           Rule + TransitionRule + RejectedStopRule
           RecipeNotifier (outbound port)
                       (no Spring, no java.sql)
```

Arrows point **inward**. Domain never imports `org.springframework` or `java.sql`.

## Package Responsibilities

- `domain` — Recipe entity types (`RecipeId`, `RecipeStatus`, `RecipeAccount`, `RecipeSaved`), business policy (`RecipePolicy`), invariant rules (`Rule`, `TransitionRule`, `RejectedStopRule`), the `DuplicateRecipe` domain error and the `RecipeNotifier` outbound port. Pure Java, zero framework imports.
- `config` — Spring configuration (`Application`, `@Bean` definition chain in `RecipeRulesConfig`) and the services: `RecipeService` (status moves, notifies on publish) and `RecipeRegistrationService` (`@Transactional`, turns a duplicate key into `DuplicateRecipe`).
- `persistence` — JPA layer: `RecipeEntity` (`@Entity` mapped to the `recipe` table, status stored as text via `@Enumerated(STRING)`), `RecipeRepository` (Spring Data `JpaRepository` with `countByBusinessKey` / `findByBusinessKey`) and `JpaConfig` (entity and repository scanning). JPA annotations stay here, never in `domain`.
- `client` — `LoggingRecipeNotifier`, the current adapter for the `RecipeNotifier` port (logs only; HTTP later).
- `dto` — Vendor payload mapping (`VendorRecipeStatusDto`) converting external status representations to domain `RecipeStatus`.
- `handler` — Placeholder package for future HTTP controller endpoints (Lab 9).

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
