# Run and troubleshoot the platform in GitHub Codespaces

The repository is the source of truth. The Codespace terminal runs the containers; pushing a commit to GitHub does not automatically rebuild already-running containers.

## 1. Synchronize the Codespace

Run from the repository root:

```bash
git pull --ff-only origin main
```

If Git reports local changes, do not reset or discard them. Inspect them with `git status --short` and reconcile them first.

## 2. Rebuild all containers

```bash
docker compose down
docker compose up --build -d
docker compose ps
```

Do not add `-v` to `docker compose down`: the PostgreSQL volume contains saved workflow data.

## 3. Check backend and frontend

```bash
curl -i http://localhost:8080/api/health
curl -i http://localhost:8080/api/workflows
curl -I http://localhost:4200/
docker compose logs --tail=100 api web
```

Expected:
- API health returns HTTP 200 and JSON with `"status":"UP"`.
- Workflow list returns HTTP 200 and a JSON array (empty before the first workflow).
- Frontend returns HTTP 200.

## 4. Run the complete smoke test

From the repository root:

```bash
bash scripts/smoke-test.sh
```

The script checks API health, creates a workflow, verifies it can be retrieved and listed (PostgreSQL persistence), then checks that the frontend serves its Angular application.

## 5. Open the frontend in Codespaces

In VS Code / Codespaces, open the **Ports** tab. Forward port `4200` if it is not already listed, then click **Open in Browser** for that port. The Codespace editor URL itself is not the application URL. Port `8080` is the API.

If the browser shows a blank page, inspect the browser console and run:

```bash
docker compose logs --tail=150 web api
```

If API calls fail but `curl http://localhost:8080/api/health` succeeds, check that the frontend is opened on the forwarded port `4200`, not the Codespace editor URL.
