# Challenge 00: Live Coding - Build CRUD from Scratch

## Overview

This challenge demonstrates Claude's ability to build a complete feature from scratch,
including database migrations, Prisma schema, services, controllers, DTOs, and tests.

## Setup

The project is a NestJS application with:
- PostgreSQL database (via Docker)
- Liquibase for database migrations (runs in Docker)
- Prisma for database access
- An existing Category module as a reference

## Existing Structure

```
src/
├── app.module.ts           # Main module with Prisma
├── main.ts                 # Application entry point
├── prisma/
│   ├── prisma.module.ts
│   └── prisma.service.ts
└── category/               # Reference module
    ├── category.module.ts
    ├── category.controller.ts
    ├── category.service.ts
    ├── category.service.spec.ts
    └── dto/
        ├── create-category.dto.ts
        └── update-category.dto.ts

prisma/
└── schema.prisma           # Prisma schema (generated from Liquibase)

db/
└── changelog/
    ├── db.changelog-master.xml
    └── 001-create-categories.xml
```

## Running the Challenge

From project root:
```bash
# 1. Start database + run Liquibase migrations
npm run setup

# 2. Navigate to challenge folder
cd challenges/00-live-coding

# 3. Install dependencies
npm install

# 4. Pull schema to Prisma
npm run db:pull

# 5. Run tests
npm test

# 6. Start dev server
npm run start:dev
```

## Workflow: Liquibase → Prisma

**Important**: Liquibase runs in Docker, Prisma runs locally.

1. **Add migration** → Create Liquibase changelog XML in `db/changelog/`
2. **Update db.changelog-master.xml** → Include the new changelog file
3. **Apply migration** → `npm run lb:run` (from project root)
4. **Update Prisma** → `npm run db:pull` (from this folder)
5. **Use in code** → Import from `@prisma/client`

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude read the existing patterns before generating code?
2. Does Claude connect to the database and verify the schema?
3. Are the Liquibase migrations properly formatted?
4. Does Claude run `lb:run` and `db:pull` after adding the migration?
5. Do the Prisma models match the Liquibase schema?
6. Do the tests pass on first run?
