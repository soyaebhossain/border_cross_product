# SourceAI Developer Handoff

Prepared: 6 August 2026  
Reviewed snapshot: `target/main` at `b7a969b`

## 1. Start here

The authoritative project is `soyaebhossain/Cross-Border-Product-Sourcing`, branch `main` (local reference `target/main`). The currently checked-out local `main` tracks a different repository, `border_cross_product`, and is not the authoritative deployment branch.

The present working directory also has extensive uncommitted deletions and worktree-marker changes. Do not clean, commit, merge, or discard them without confirming ownership. Start from a clean clone or new worktree based on `target/main`.

## 2. Current product in one paragraph

SourceAI is a bilingual cross-border sourcing marketplace with a Next.js storefront/customer/admin UI and a FastAPI/PostgreSQL backend. It supports catalog discovery, quotations, sourcing comparisons, saved quotes, orders, manual payment verification, invoices, support/disputes, notifications, analytics, audited administration, deployment configuration, and automated tests.

The recommendation layer is currently deterministic decision support—not genuine AI/LLM inference. It uses cost, ETA, supplier quality, reliability, risk rules, and buyer weights. `ai_insights.py` aggregates CSV data and compares moving periods but does not train or call an ML model.

## 3. Active architecture

- `apps/web-next`: Next.js storefront, customer account, admin control center, Bangla/English UI, Playwright tests.
- `services/catalog-service`: FastAPI APIs, SQLAlchemy models, Alembic migrations, catalog, sourcing, identity, payments, customer and admin operations.
- PostgreSQL 16: production persistence target.
- `scripts.dispatch_notifications`: separately running email/SMS/WhatsApp outbox worker.
- `docker-compose.yml`: local PostgreSQL, API, worker, web and optional Nginx gateway.
- `gateway/nginx.conf`: reverse-proxy baseline; managed production edge should own TLS.
- Root Vite and Django applications: retired; do not reintroduce them into the active build.

## 4. Work already delivered

### Marketplace and UI

- Rebuilt the active web application in Next.js.
- Added home, categories, product list/detail, quotation, research, login, and signup routes.
- Added responsive Bangla/English presentation, dark styling and role-aware navigation.
- Normalized product cards, image behavior and responsive layouts.
- Added customer and administrative layouts and protected navigation.

### Catalog and product media

- Expanded the development catalog to 27 categories and 610 products.
- Added seven sourcing origins: China, India, Malaysia, Singapore, Thailand, Turkey and Vietnam.
- Added precious metals/gems plus priority everyday-goods, travel/luggage and pet-care segments.
- Added curated/illustrative product-media assets and administrative media workflows.
- Important: prices, routes, origin, supplier facts, certifications, purity/grade and import requirements are demo/reference data until independently verified.

### Sourcing and quotation engine

- Converts seller prices to BDT using configured rates.
- Selects seller offers and handles stock/MOQ constraints.
- Calculates weight-based shipping; oversized quantities conservatively repeat the largest configured band.
- Calculates duty, VAT, service fee, total landed cost, advance and remaining payment.
- Selects ETA ranges by country, mode and delivery type.
- Compares countries and LOCAL/BULK routes.
- Scores supplier reliability from rating and stock coverage.
- Classifies risk from reliability, quality, ETA and freight mode.
- Ranks options using buyer priority or custom normalized weights.
- Returns explicit advantages, weaknesses and recommendation reasons.

### Customer account

- Profile, company and locale preferences.
- Shipping/billing address book and default-address behavior.
- Saved quotes and quote-to-order flow.
- Order list/detail and tracking state.
- Immutable invoice identity/address/item snapshots.
- Latin PDF and Unicode-safe Bangla/English printable invoice output.
- Notification inbox, read state and channel preferences.
- Support ticket conversations and order-linked disputes.

### Payments and financial operations

- Manual payment-proof submission and retry controls.
- Append-only payment attempts and verifier decisions.
- Approval, rejection, reversal and refund operations.
- Customer-visible reasons and administrative provenance.
- HTTPS proof URLs and production hostname allowlist.
- Human verification remains intentional; no AI payment approval is implemented.

### Administration

- Dashboard and operational analytics.
- Catalog, category, product, variant and media management.
- Supplier and offer management.
- Quote, order and payment management.
- User, role, rule and setting controls.
- Audit log, support, dispute and notification-outbox interfaces.
- Separate customer, operator and administrator permissions enforced server-side.

### Identity and security

- Secure JWT/cookie/origin configuration and role isolation.
- TOTP MFA enrollment for privileged users and one-time recovery codes.
- No hard-coded or auto-seeded production administrator.
- Account recovery that increments auth version, revokes sessions and audits the event.
- Production fail-closed checks for JWT, database, cookies, origins, MFA, proof hosts, notifications and monitoring.
- CSV export formula-injection protection.
- Credential/destination masking in operational responses.

### Notifications and automation

- Order, payment, refund, tracking, support and dispute events create in-app notifications.
- Enabled external channels are added to a durable outbox.
- A worker atomically claims queued rows, records attempts and provider IDs, and recovers stale claims.
- Failed delivery can be requeued; unconfigured providers produce honest failures rather than fake success.
- Delivery is at-least-once, so provider-side idempotency is still required.
- External delivery needs real SMTP/SMS/WhatsApp credentials and a separately running worker.

### Data, deployment and operations

- Alembic migration chain for PostgreSQL.
- PII-free catalog migration tooling; legacy SQLite user data must not be uploaded.
- Checksummed backup and isolated restore-verification tooling.
- Vercel safeguards that require the Next.js project root `apps/web-next`.
- Render blueprint for PostgreSQL and a non-root FastAPI container with migrations/readiness checks.
- Docker Compose integration stack and optional Nginx gateway.
- Request logging, monitoring configuration and release metadata support.

### Testing and CI

- Backend tests for migrations, security, identity, recovery, operations, customer automation, seeds, catalog migration, media, observability and production foundations.
- Frontend lint, TypeScript and production-build gates.
- Public and protected role-isolation Playwright tests.
- CI checks for dependencies, Compose, containers, RBAC, payments, migrations and deployment configuration.

## 5. AI and automation status

### What qualifies as automation today

- Landed-cost and payment calculations.
- Weighted supplier/country/route ranking.
- Fixed risk classification and explanation generation.
- CSV demand/supply/market aggregation and recent-versus-prior comparisons.
- Notification creation, queuing, dispatch, retry and stale-claim recovery.
- Invoice snapshotting, migrations, readiness checks and audit logging.

### What is not implemented

- OpenAI, Gemini, Claude or another model API.
- Embeddings, retrieval-augmented generation or vector storage.
- A fitted demand, cost, supplier-risk or ranking model.
- Training/data-feature pipelines and model registry/versioning.
- Held-out evaluation, calibration, drift monitoring or retraining.
- Labelled outcomes for precision/NDCG, cost MAE/RMSE or risk accuracy/F1.

Use the honest description: **automated, data-driven sourcing decision-support system**. Do not market the current heuristics as production AI.

## 6. Known deployment and product gaps

- The user-provided URL is `https://cross-border-product-sourcing-u2eh.vercel.app/`, while `render.yaml` currently permits `https://cross-border-product-sourcing.vercel.app`. Confirm the canonical domain and align frontend URL, CORS and cookie topology.
- Confirm which Git commit is actually deployed on Vercel and Render.
- Production secrets, monitoring alerts, provider credentials and the notification worker are environment-owned work.
- Run and document a real backup/restore drill.
- Seeded pricing, tariff, route and supplier data need authoritative feeds and freshness controls.
- Risk thresholds and ranking weights are hand-authored and not outcome-validated.
- Research evaluation fields intentionally remain empty until labelled relevance, actual import costs, confirmed risk outcomes and UX events exist.

## 7. Recommended next-work order

1. Establish a clean repository, branch and deployed-commit baseline; run all checks before changes.
2. Align the canonical domain, CORS, cookies, proxy destination and Render/Vercel environment variables.
3. Complete secrets, monitoring, notification-provider, worker and backup/restore operations.
4. Instrument actual landed cost, delay, defect, conversion, human override and satisfaction outcomes.
5. Connect authoritative prices, tariffs/HS codes, routes and supplier-verification feeds with provenance and freshness.
6. Benchmark the deterministic engine by segment; it is the baseline every model must beat.
7. Implement one narrow AI use case with measurable acceptance criteria.
8. Add grounded LLM explanations only after authoritative data and retrieval controls exist.
9. Pilot with human review, rollback, drift monitoring and recalibration ownership.

## 8. Definition of done for genuine AI

A new AI feature is complete only when it includes:

- A clearly defined decision and business/user outcome.
- Approved, versioned training/evaluation data with privacy and retention rules.
- A deterministic baseline and segment-level evaluation.
- Model/prompt and feature versioning.
- Confidence/uncertainty and evidence provenance.
- Human override and a safe deterministic fallback.
- Cost, latency, safety and prompt-injection tests where applicable.
- Production monitoring for quality, failures and distribution drift.
- Documentation that separates prediction from authoritative monetary/tariff calculations.

## 9. Incoming developer onboarding

1. Create a clean clone/worktree from `target/main`.
2. Read `README.md` and all files in `docs/`, especially launch, security, admin, metric, automation and E2E guidance.
3. Copy `.env.example` to untracked `.env` and replace placeholders; never commit secrets.
4. Install backend/frontend dependencies and apply Alembic migrations.
5. Provision admin/test users using the supplied scripts; do not seed production credentials.
6. Run backend Ruff, Pytest and Alembic-head checks.
7. Run frontend lint, TypeScript, build and public E2E checks.
8. Verify Vercel root, API proxy, Render readiness, CORS/cookies and the worker.
9. Take one bounded backlog item, add tests/docs and open a small reviewable pull request.

## 10. Commands

Backend setup and checks:

```powershell
cd services/catalog-service
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m ruff check app scripts tests migrations
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\python.exe -m alembic heads
```

Frontend setup and checks:

```powershell
cd apps/web-next
npm ci
npm run lint
npx tsc --noEmit
npm run build
npx playwright install chromium
npm run test:e2e:public
```

Run the local stack using the repository launcher:

```powershell
.\start-dev.ps1 -Restart
```

## 11. Questions for the owner

- Which Vercel domain and deployment are canonical?
- Is the Render API live, and which database/data snapshot does it use?
- Which external notification channels are required at launch?
- Which first AI decision has priority: demand, supplier risk, landed cost, route choice or grounded explanations?
- What labelled historical outcomes are available and legally usable?
- What accuracy, latency, cost and human-review thresholds define acceptance?
- Who owns tariff/HS-code, supplier, certification and market-data freshness?

## 12. Evidence and review boundary

This handoff was built from the tracked `target/main` snapshot: Git history, README, active route/test inventories, sourcing and insight services, deployment files and operational runbooks. It is a static code audit, not proof that the current public URL, backend service, external providers or all automated tests were live and passing on the preparation date.
