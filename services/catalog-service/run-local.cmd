@echo off
set CATALOG_DATABASE_URL=sqlite:///./catalog-rebuild.sqlite3
set CATALOG_JWT_SECRET=local-dev-access
set CATALOG_LEGACY_SQLITE_PATH=..\..\backend\db.sqlite3
set CATALOG_LEGACY_MEDIA_PATH=..\..\backend\media
set CATALOG_SUPPLY_CHAIN_CSV_PATH=..\..\Data\supply_chain_data.csv
.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8001
