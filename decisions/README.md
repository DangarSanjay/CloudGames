# Decision Log (ADRs)

This folder records **architecture decisions** for CloudGames, one file per decision, in
the style of [ADRs](https://adr.github.io/). The goal is **context management**: anyone
(or any AI session) can recover *why* the project is built the way it is without re-reading
the whole chat history.

Each ADR follows: **Context · Decision · Alternatives considered · Consequences · Status**.

## Index
| # | Decision | Status |
|---|----------|--------|
| [0001](0001-tech-stack.md) | Tech stack: React+Vite+Tailwind / FastAPI / DynamoDB | Accepted |
| [0002](0002-aws-architecture.md) | AWS architecture: EC2 + ALB + ASG via Terraform | Accepted |
| [0003](0003-game-selection.md) | Games: Connect Four + Chess (no Tic Tac Toe) | Accepted |
| [0004](0004-game-state-model.md) | Game-state model: REST polling + DynamoDB item per session | Accepted |

## Adding a new decision
Copy the structure of an existing file, increment the number, and add a row above.
