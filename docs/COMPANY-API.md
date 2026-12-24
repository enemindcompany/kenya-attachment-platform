# Company API — design and implementation plan

The Company API will allow verified employers to connect their own careers websites, HR tools and recruitment systems to the Kenya Attachment Platform.

## Planned API capabilities

- Read published opportunities belonging to the authenticated company.
- Create, update, publish, pause and close the company's opportunities.
- Receive applications submitted through an approved company website.
- Read application summaries and status changes for that company's vacancies.
- Synchronise company branches, departments and locations.
- Receive signed webhooks for application and placement events.

## Proposed API version

Base path: `/api/v1`

Initial public read endpoint:
- `GET /api/v1/opportunities` — published opportunities only.

Company-authenticated endpoints:
- `POST /api/v1/opportunities`
- `PATCH /api/v1/opportunities/{id}`
- `POST /api/v1/opportunities/{id}/publish`
- `POST /api/v1/applications` — submit an application with the applicant's explicit consent.
- `GET /api/v1/company/applications` — only the authenticated company's applications.

## Security requirements

1. API credentials are generated and revoked from the company dashboard.
2. Store only a one-way hash of secret API keys; show the secret once at creation.
3. Use scoped permissions, per-key rate limits, expiry and last-used metadata.
4. Enforce company ownership on every vacancy and application query.
5. Never expose private student records through public opportunity endpoints.
6. Student documents require a valid application relationship and explicit access authorization.
7. Validate webhook signatures and support replay protection.
8. Record security-sensitive actions in an audit log.
9. Keep privileged service credentials on the server only; never place them in frontend code or Git.
10. Publish OpenAPI documentation and integration examples before issuing production credentials.

## Planned webhook events

- `application.created`
- `application.status_changed`
- `placement.confirmed`
- `opportunity.closed`

## Implementation sequence

1. Company registration and verification.
2. Company, branch, opportunity and application database schema.
3. Server-side authorization and row-level access policies.
4. API key management and scoped authentication.
5. Versioned REST endpoints and request logging.
6. Webhook subscriptions, signatures and delivery retries.
7. OpenAPI specification, examples and a company developer portal.

This document describes the intended API contract. It is not a live API and no production credentials or endpoints are active yet.