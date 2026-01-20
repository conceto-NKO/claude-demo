# Manual Deployment Steps

## Pre-deployment Checks

1. Ensure you're on the `main` branch
2. Pull latest changes: `git pull origin main`
3. Check for uncommitted changes
4. Verify Node.js version is 18+
5. Verify Docker is running

## Build Steps

1. Install dependencies: `npm ci`
2. Run linter: `npm run lint`
3. Run tests: `npm test`
4. Build production bundle: `npm run build`

## Database Migration

1. Create database backup: `pg_dump -h localhost -U admin mydb > backup_$(date +%Y%m%d_%H%M%S).sql`
2. Run migrations: `npm run migrate`
3. Verify migration: `npm run migrate:status`

## Deployment

1. Stop current containers: `docker compose down`
2. Pull new images: `docker compose pull`
3. Start containers: `docker compose up -d`
4. Wait for health checks: check http://localhost:3000/health
5. Run smoke tests: `npm run test:smoke`

## Post-deployment

1. Clear CDN cache: `curl -X POST https://cdn.example.com/purge`
2. Notify team in Slack: `#deployments` channel
3. Update deployment log

## Rollback (if needed)

1. Stop containers: `docker compose down`
2. Restore database: `psql -h localhost -U admin mydb < backup_YYYYMMDD_HHMMSS.sql`
3. Deploy previous version: `git checkout HEAD~1 && ./deploy.sh`
