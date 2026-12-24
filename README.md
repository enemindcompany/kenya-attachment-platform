# Kenya Attachment Platform

A national platform concept connecting students, universities and colleges, lecturers, employers, accommodation providers and skills educators around industrial attachment and work-based learning in Kenya.

## Product areas

- Student profiles, placement discovery and application tracking.
- Institution and lecturer dashboards for supervision and assessment visits.
- Digital logbooks, report preparation and evidence uploads.
- Employer vacancy management, applicant review and placement decisions.
- Skills Academy with practical courses, projects and industry mentorship.
- Accommodation discovery near attachment locations.
- Insurance workflow integrations, subject to partner confirmation.
- Company API for employers to connect their websites and HR systems.

## Technology foundation

- React + TypeScript + Vite frontend.
- API-first backend architecture.
- PostgreSQL data model with institution and company-level access controls.
- Secure file storage and optional Google Drive integration.
- Progressive Web App support planned.

Backend provider and production integrations will be finalised before authentication, database migrations or credentials are introduced.

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Public repository security

This repository is public. Never commit passwords, access tokens, API secrets, private keys, service-role keys, real student records or insurance documents. Use environment variables and keep local `.env` files out of Git.

## Company API

See [docs/COMPANY-API.md](docs/COMPANY-API.md) for the proposed versioned API, endpoints, webhook events and security requirements. The API is planned; it is not live yet.
