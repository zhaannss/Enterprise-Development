## Rating 2
- REST: POST, GET, 201, 400, 404, 409
- Security: login, two roles (JUNIOR, SENIOR), locked approve, 401, 403
- Frontend: your page on the server, in this process or its own project
- Config: dev and prod, health and info
- Integration: timeout, correlation id, one log line
- Delivery: Dockerfile, CI verify, CD to the server, public health 200
- Frozen: bug fixes only until the defense

## Endterm
- API contract: OpenAPI title and version v1, bearer scheme, versioning rules (docs/API.md)
- Architecture: modular monolith, what could become a service, notify-after-commit decision (docs/ARCHITECTURE.md)
- Delivery: Render deploy-hook workflow for verified pushes to main.
- Production failures written down (docs/INCIDENTS.md)
