# CloudGames — Task Tracker

Living checklist for building **CloudGames**, a cloud-hosted multiplayer game arcade on
AWS (modeled on [CloudPlay](https://github.com/DangarSanjay0111/CloudPlay)). Games:
**Connect Four + Chess**. See [`decisions/`](decisions/) for the rationale behind each
architectural choice.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done

---

## Phase 1 — Scaffold & tracking
- [x] Create repo structure under `~/Desktop/CloudGames` + `git init`
- [x] Write this `tasks.md`
- [x] Seed `decisions/` (ADR 0001–0004 + index)
- [x] Root `README.md` + `.gitignore`

## Phase 2 — Backend skeleton (`Server/`)
- [x] `requirements.txt` (fastapi, uvicorn, boto3, chess, pydantic) — version floors (Py 3.14)
- [x] `models/session.py` — pydantic request/response models
- [x] `games/base.py` — `Game` interface (new_state / apply_move / starting_turn)
- [x] `store/dynamo.py` — DynamoDB session CRUD + TTL (USE_LOCAL_STORE fallback)
- [x] `main.py` — FastAPI app, CORS, `/health`, `/session/*`, `/sessions`

## Phase 3 — Connect Four
- [x] `games/connect_four.py` — 7×6 board, drop, 4-in-a-row win/draw detection
- [x] Wire `connect_four` into session API (registry)
- [x] `tests/test_connect_four.py` — win (H/V/diag) + draw + illegal (7 tests pass)

## Phase 4 — Chess
- [x] `games/chess.py` — wrap `chess` lib, FEN state, legality + check/checkmate
- [x] Wire `chess` into session API (registry)
- [x] `tests/test_chess.py` — legal/illegal moves + fool's-mate checkmate (5 tests pass)

## Phase 5 — Frontend shell (`frontend/`)
- [x] Scaffold Vite + React + Tailwind (package.json, vite/tailwind/postcss config)
- [x] `src/config.js` (BASE_URL), `App.jsx` routing, `index.css`, `api.js`, `useSession.js`
- [x] `components/Navbar.jsx`, `components/SessionPanel.jsx`
- [x] `pages/Landing.jsx`, `pages/Games.jsx`, `pages/About.jsx`

## Phase 6 — Game UIs
- [x] `pages/ConnectFour.jsx` — 7×6 grid, column drop, poll for opponent
- [x] `pages/Chess.jsx` — 8×8 board, click-to-move (UCI), FEN render
- [x] `npm run build` compiles clean; play both games via create/join sessions

## Phase 7 — Terraform (`terraform/`)
- [x] `variables.tf`, `outputs.tf`
- [x] DynamoDB table + TTL
- [x] IAM role + instance profile (DynamoDB access)
- [x] Launch template + `user_data.sh` (systemd + uvicorn)
- [x] ALB + target group (`/health`) + ASG + target-tracking scaling policy
- [x] `terraform/README.md`

## Phase 8 — Test & deploy
- [x] `pytest` green (12 passed)
- [x] Live end-to-end via running server: Connect Four → player1 wins, Chess fool's-mate → player2 wins
- [x] `curl /health` OK (200), `GET /` lists both games
- [ ] `terraform validate`/`plan` — pending (terraform CLI not installed locally; run on deploy)
- [x] Deploy steps documented in root `README.md` + `terraform/README.md`
- [ ] `terraform apply` — NOT run (billable; awaits explicit user approval)

---
**Status: BUILD COMPLETE.** Backend + frontend fully working locally. Only the actual AWS
`terraform validate/plan/apply` remains, which requires the terraform CLI + an AWS account.
