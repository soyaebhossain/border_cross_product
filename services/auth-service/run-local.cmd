@echo off
set PORT=3000
set AUTH_DB_TYPE=sqlite
set AUTH_SQLITE_PATH=auth-service.sqlite3
set AUTH_JWT_ACCESS_SECRET=local-dev-access
set AUTH_JWT_REFRESH_SECRET=local-dev-refresh
node dist/main.js
