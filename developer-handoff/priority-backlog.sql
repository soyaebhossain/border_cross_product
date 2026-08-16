-- Recommended sequence derived from the reviewed implementation and documented production gaps.
SELECT *
FROM (VALUES
  (1, 'Establish a clean branch and deployment baseline', 'Two remotes, dirty local state and uncertain deployed commit can cause lost or misdirected work', 'Canonical repo/branch/commit/domain are documented and clean CI plus production smoke results are recorded'),
  (2, 'Finish production operations', 'CORS, secrets, providers, monitoring, backups and worker execution determine whether existing features actually work', 'Go-live checklist passes with alerting, restore drill and real provider sandbox delivery'),
  (3, 'Instrument decision outcomes', 'AI cannot be evaluated without actual landed cost, delays, defects, conversion, overrides and user feedback', 'Versioned event/schema definitions collect outcome labels with privacy and retention controls'),
  (4, 'Connect authoritative sourcing feeds', 'Seeded prices, tariffs, routes and supplier facts are not commercial truth', 'Freshness, provenance, reconciliation and fallback rules exist for each critical input'),
  (5, 'Benchmark deterministic recommendations', 'The heuristic is the baseline any model must beat', 'Offline dataset reports ranking quality, landed-cost error, risk performance and segment-level failures'),
  (6, 'Implement one genuine AI use case', 'A narrow measurable model is safer than adding a general AI label', 'Versioned model/prompt, evaluation, confidence, provenance, fallback, monitoring and human override ship together'),
  (7, 'Add an explanation assistant only after grounding', 'LLM prose without verified facts can create confident sourcing errors', 'Responses cite approved records, never alter monetary truth, resist prompt injection and clearly flag uncertainty'),
  (8, 'Run staged pilot and recalibration', 'Real outcomes will expose distribution shift and rule/model weaknesses', 'Pilot acceptance thresholds pass and rollback/retraining ownership is documented')
) AS priority_backlog(priority, item, reason, done_when)
ORDER BY priority;
