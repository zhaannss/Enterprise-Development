# Architecture

## Monolith, microservices, modular monolith

| | Monolith | Microservices | **Ours: modular monolith** |
| --- | --- | --- | --- |
| Programs | one | one per service | **one jar** |
| Databases | one | one per service, never shared | **one PostgreSQL** (`recipe`, `app_user`) |
| Deploys | one | one per service | **one Docker image** |
| Calls between parts | method calls | network (HTTP, messages) | **method calls through ports** |
| Transactions | one ACID transaction | none across services | **one transaction per use case** |

The code is split into modules (packages) with one-way dependencies:

```
handler  ->  config (services)  ->  domain  <-  persistence
                                       ^
                               client (adapter)          correlation, security (cross-cutting)
```

- `domain` has no Spring import. It owns the rules (`RecipePolicy`, `RejectedStopRule`) and the ports (`RecipeNotifier`).
- `client.HttpRecipeNotifier` implements the `RecipeNotifier` port. The domain does not know HTTP exists.
- The only network call leaves the program: `POST /notifications` to the downstream system.

## What could become a service later

| Candidate | Why it can split | What it would cost |
| --- | --- | --- |
| Notifications | Already behind the `RecipeNotifier` port and already outside our transaction | Its own deploy; an event or a transactional outbox instead of a direct HTTP call |
| Identity (register, login, JWT) | Own data (`app_user`), own change rate, reusable by other apps | Every service must validate its tokens; issuer and key management |
| Recipe moderation | The core: recipes, statuses, the locked approve | Stays as the main service |

Rule: split along a boundary that already has its own data and does not need a shared transaction.

## Observability: logs, metrics, traces

| Signal | Answers | Shipped | Where |
| --- | --- | --- | --- |
| Logs | What happened to one request | Yes | One line per status change or downstream failure; pattern `%5p correlationId=%X{correlationId:-}` |
| Metrics | How many, how slow, over time | Yes, in process | Micrometer times the `RestClient` (the builder Boot observes); `/actuator/metrics` is not exposed (404) |
| Traces | Where the time went across services | No | The correlation id links our log lines to the downstream's log lines |

Log lines never carry a recipe title, an email, a password or a token.

## Correlation id across calls

1. `CorrelationFilter` runs first (`HIGHEST_PRECEDENCE`, before Spring Security).
2. It keeps the caller's `X-Correlation-Id` if it is 1-64 characters without whitespace, otherwise it generates a UUID.
3. It writes the id to the response header and to the MDC.
4. Everyone else only reads it with `Correlation.current()`: the error body of 400/401/403/404/409/500, every log line, and the `X-Correlation-Id` header of the outbound `POST /notifications` (a `RestClient` interceptor).

## Timeouts and retries

- One `Duration` for connect and read: `app.downstream.timeout` (2s), applied in `DownstreamClientConfig`.
- The `POST /notifications` is attempted once. It is a write: after a timeout we do not know whether it arrived, so a retry could notify twice. A 4xx will not change on retry.
- Mapping: timeout, connection refused, 429, 5xx -> `DownstreamUnavailable`; other 4xx -> `DownstreamRejected`.

## Decision: notify after commit (architecture trade-off)

**Context.** Approving a recipe publishes it and tells the downstream system. The downstream can be slow or down.

**Options.**

| | A: required call before commit | **B: side effect after commit (chosen)** |
| --- | --- | --- |
| Downstream timeout or 5xx | approve fails (503), row unchanged | **approve answers 200, row stays PUBLISHED** |
| Our availability | depends on the downstream | independent of the downstream |
| Database | transaction open during the network call | transaction closed before the call |
| Risk | none for consistency | a notification can be lost |

**Decision.** B. Publishing is our business decision; the notification is information for another system. `RecipeService` commits `MODERATION -> PUBLISHED` through `TransactionOperations`, then calls the notifier once and logs a failure. A second approve finds `PUBLISHED` and does not call again.

**Consequence.** If the process dies between the commit and the call, the notification is lost. The next step would be a transactional outbox: write "to notify" in the same transaction and let a background job send it.
