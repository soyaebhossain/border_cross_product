-- Reviewed aggregation of `git log target/main --reverse --date=short`.
-- This portable SQL reproduces the bounded chart dataset.
SELECT *
FROM (VALUES
  ('Baseline', '2026-01-01', 2, 'Initial application and first dashboard/media fixes'),
  ('Rebuild', '2026-07-15', 7, 'Next.js rebuild and Vercel/Render monorepo deployment'),
  ('Hardening', '2026-07-30', 14, 'Security automation proxy catalog media and UI hardening'),
  ('Merge', '2026-08-03', 1, 'Professional authentication UI work merged to main')
) AS commit_phases(phase, date, commits, focus)
ORDER BY date;
