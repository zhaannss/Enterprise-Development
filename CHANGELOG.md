## Rating 2
- REST: POST, GET, 201, 400, 404, 409
- Security: login, two roles (JUNIOR, SENIOR), locked approve, 401, 403
- Config: dev and prod, health and info
- Integration: timeout, correlation id, one log line
- Delivery: Dockerfile, Actions verify, local health 200
- Frozen: bug fixes only until the defense

## Endterm
- API contract: OpenAPI title and version v1, bearer scheme, versioning rules (docs/API.md)
- Architecture: modular monolith, what could become a service, notify-after-commit decision (docs/ARCHITECTURE.md)
- Delivery: image pushed to GHCR only after a green verify on main
- Production failures written down (docs/INCIDENTS.md)
