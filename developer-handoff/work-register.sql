-- Reviewed delivery register derived from target/main history and tracked implementation.
SELECT *
FROM (VALUES
  (1, 'Marketplace rebuild', 'Next.js storefront, product/category discovery, product detail, quotation flow and responsive bilingual experience', 'Keep apps/web-next as Vercel root'),
  (2, 'Sourcing decisions', 'Landed-cost calculation, ETA, risk rules, supplier reliability and weighted route/country ranking', 'Heuristic and explainable; not validated ML'),
  (3, 'Catalog expansion', '27 categories, 610 development products, seven origins and expanded segments', 'Seed/demo values need live verification'),
  (4, 'Product media', 'Curated media workflow, illustrative assets and normalized card/image behavior', 'Preserve licensing/provenance checks for new media'),
  (5, 'Customer account', 'Profile, addresses, saved quotes, orders, invoices, notifications, support and disputes', 'Ownership checks repeat at API layer'),
  (6, 'Payments and finance', 'Append-only manual proof decisions, reversal, refund and invoice state', 'Human verification remains intentional'),
  (7, 'Admin operations', 'Role-aware management and audit surfaces', 'Admin/operator permissions differ'),
  (8, 'Identity and security', 'MFA, recovery, session revocation, audit and proof-host validation', 'Production config fails closed'),
  (9, 'Customer automation', 'In-app and external notification outbox/worker', 'Requires credentials and separately running worker'),
  (10, 'Data operations', 'Migrations, PII-free catalog transfer, backup and restore verification', 'Never upload legacy user SQLite data'),
  (11, 'Deployment', 'Vercel, Render, Docker Compose and readiness checks', 'Canonical domain/CORS mismatch needs verification'),
  (12, 'Quality gates', 'Backend, migration, security, build and browser tests plus CI', 'Capture a clean baseline before changes')
) AS work_register("order", workstream, delivered, handoff)
ORDER BY "order";
