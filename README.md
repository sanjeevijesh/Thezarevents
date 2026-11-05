# THEZAR - Multi-District Talent Competition Management Platform

> **"THEZAR – THE STAGE IS YOURS"**  
> Discovering the extraordinary talents of Tamil Nadu across all 38 districts.

---

## Overview

THEZAR is a multi-district talent competition management platform designed to run large-scale state-wide talent competitions across Tamil Nadu, from grassroots district rounds to the Grand Finale in Chennai.

The initial pilot competition is the **Tirunelveli District Cooking Competition**, built on an extensible architecture supporting Dancing, Singing, and Special Talents across all 38 districts of Tamil Nadu.

## Monorepo Architecture

- **`apps/web`**: Next.js 15 App Router frontend deployed to **Vercel**.
- **`apps/api`**: Node.js/TypeScript REST API deployed to **Render**.
- **`apps/worker`**: Render Background Worker for outbox notifications & PDF generation.
- **`packages/types`**: Shared TypeScript models & database typings.
- **`packages/validation`**: Shared Zod schemas for forms and API validation.
- **`packages/shared`**: Reusable utilities, QR cryptographic signature tools, Tamil Nadu district master.
- **`supabase/`**: PostgreSQL 16 migrations, RLS security policies, stored procedures, and seed data.

## Documentation Index

Comprehensive documentation is provided in [`docs/`](./docs/):
- [Architecture & Topology](./docs/ARCHITECTURE.md)
- [Business Requirements & SRS](./docs/REQUIREMENTS.md)
- [Database Schema & ERD](./docs/DATABASE_SCHEMA.md)
- [RBAC & Security Matrix](./docs/RBAC_MATRIX.md)
- [Configurable Business Rules](./docs/BUSINESS_RULES.md)
- [API Contract Specification](./docs/API_DOCUMENTATION.md)
- [Local Setup Guide](./docs/SETUP.md)
- [Deployment Guide (Vercel & Render)](./docs/DEPLOYMENT.md)
- [Environment Variables Reference](./docs/ENVIRONMENT_VARIABLES.md)
- [QA & Testing Specification](./docs/TESTING.md)
- [Production Readiness Checklist](./docs/PRODUCTION_CHECKLIST.md)

## Quick Start

```bash
# Install dependencies
npm install

# Run database migrations in Supabase SQL editor (see supabase/migrations/)

# Start development servers
npm run dev
```

For detailed setup instructions, please see [SETUP.md](./docs/SETUP.md).

