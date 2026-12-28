#!/usr/bin/env bash
set -euo pipefail

API_URL="${API_URL:-http://localhost:8080}"
WEB_URL="${WEB_URL:-http://localhost:4200}"

echo "[1/4] Checking API health..."
curl --fail --silent --show-error "${API_URL}/api/health" | grep -q '"status":"UP"'

echo "[2/4] Creating a workflow..."
RESPONSE="$(curl --fail --silent --show-error \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Traiter les demandes commerciales reçues par e-mail"}' \
  "${API_URL}/api/workflows/design")"
WORKFLOW_ID="$(printf '%s' "$RESPONSE" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')"

echo "[3/4] Checking persistence and retrieval..."
curl --fail --silent --show-error "${API_URL}/api/workflows/${WORKFLOW_ID}" | grep -q "$WORKFLOW_ID"
curl --fail --silent --show-error "${API_URL}/api/workflows" | grep -q "$WORKFLOW_ID"

echo "[4/4] Checking frontend delivery..."
curl --fail --silent --show-error "${WEB_URL}/" | grep -q '<nx-root>'

echo "Smoke test passed: API, workflow creation, PostgreSQL persistence, retrieval and frontend delivery."
