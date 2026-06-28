# CloudGames

A cloud-hosted **multiplayer game arcade** running on AWS — modeled on
[CloudPlay](https://github.com/DangarSanjay0111/CloudPlay). Two games:
**Connect Four** and **Chess**, both turn-based with server-authoritative state.

> Architecture in one line: React + Vite + Tailwind → FastAPI + Boto3 → DynamoDB,
> deployed on EC2 behind an Application Load Balancer in an Auto Scaling Group,
> provisioned with Terraform.

## Why this design
Gameplay is **turn-based state over REST** (not video streaming). Each game session is a
single DynamoDB item with a TTL for automatic cleanup. The backend is **game-agnostic**:
the session API takes a `game_type` and dispatches to a pluggable game module, so adding
games later is trivial. Full rationale lives in [`decisions/`](decisions/).

## Repository layout
```
CloudGames/
├── tasks.md          # live progress tracker
├── decisions/        # ADR-style decision log (read this for the "why")
├── Server/           # FastAPI backend + game logic
├── frontend/         # React + Vite + Tailwind client
└── terraform/        # AWS infrastructure as code
```

## Tech stack
| Layer    | Tech |
|----------|------|
| Frontend | React, Vite, Tailwind CSS |
| Backend  | Python, FastAPI, Uvicorn, Boto3 |
| State    | Amazon DynamoDB (TTL-based session cleanup) |
| Infra    | AWS EC2, Application Load Balancer, Auto Scaling Group, Terraform |
| Chess    | [`python-chess`](https://python-chess.readthedocs.io/) for rules/validation |

## Local development

### Backend
```bash
cd Server
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# Local mode: set USE_LOCAL_STORE=1 to use an in-memory store (no AWS needed)
USE_LOCAL_STORE=1 uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
Env vars: `AWS_REGION` (default `ap-south-1`), `DYNAMODB_TABLE`
(default `cloudgames-sessions`), `USE_LOCAL_STORE` (set to `1` to skip DynamoDB).

### Frontend
```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```
Set `BASE_URL` in `src/config.js` to `http://localhost:8000` for local dev.

## Deploy (AWS)
See [`terraform/README.md`](terraform/README.md). In short:
```bash
cd terraform
terraform init
terraform plan
terraform apply        # creates billable AWS resources
```
`terraform output alb_dns_name` gives the public URL.

## Testing
```bash
cd Server && pytest
```

## API (backend)
| Method | Route | Purpose |
|--------|-------|---------|
| GET  | `/` | service banner |
| GET  | `/health` | app + DynamoDB health (ALB target check) |
| POST | `/session/start` | create a game session (`game_type`, `players`) |
| GET  | `/session/{id}` | fetch session state (frontend polls) |
| POST | `/session/move` | submit a move |
| POST | `/session/end` | delete a session |
| GET  | `/sessions` | count active sessions |
