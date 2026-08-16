-- Reviewed component inventory derived from README.md and the target/main tree.
SELECT *
FROM (VALUES
  (1, 'Web application', 'apps/web-next', 'Active', 'Next.js public storefront, customer account, admin control center, Bangla/English UI, E2E tests'),
  (2, 'API service', 'services/catalog-service', 'Active', 'FastAPI business APIs, SQLAlchemy persistence, Alembic migrations, security, sourcing and automation'),
  (3, 'Database', 'PostgreSQL 16', 'Active target', 'Transactional production data; SQLite is not the production deployment target'),
  (4, 'Worker', 'scripts.dispatch_notifications', 'Configured', 'Email/SMS/WhatsApp outbox dispatch, claims, attempts and failure tracking'),
  (5, 'Local orchestration', 'docker-compose.yml', 'Active', 'PostgreSQL, API, notification worker, web and optional gateway'),
  (6, 'Edge gateway', 'gateway/nginx.conf', 'Baseline', 'Local/reverse-proxy topology; managed production edge owns TLS'),
  (7, 'Legacy apps', 'root Vite and backend Django', 'Retired', 'Not part of active build; do not restore without an explicit migration decision')
) AS system_map("order", area, location, status, responsibility)
ORDER BY "order";
