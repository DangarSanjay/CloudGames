# ADR 0002 — AWS architecture

**Status:** Accepted · 2026-06-28

## Context
The app must run on AWS, mirroring CloudPlay's deployment model, and be reproducible as
code.

## Decision
Deploy with the **same topology as CloudPlay**, provisioned via **Terraform**:
- **EC2** instances running the FastAPI app (Uvicorn on port 8000)
- **Application Load Balancer (ALB)** in front, health-checking `/health`
- **Auto Scaling Group (ASG)** with a target-tracking policy on ALB request count
- **DynamoDB** table `cloudgames-sessions` for session state

Additions beyond CloudPlay (which assumed they pre-existed):
- The **DynamoDB table is defined in Terraform** (PAY_PER_REQUEST, TTL enabled).
- An **IAM role + instance profile** grants EC2 least-privilege DynamoDB access.
- Hard-coded values from the reference are replaced with **variables**.

## Alternatives considered
- **ECS Fargate** — less server management, more modern, but diverges from the reference.
- **Serverless (API Gateway + Lambda + S3/CloudFront)** — cheapest at low traffic, fully
  managed, but a different mental model than CloudPlay.

## Consequences
- Faithful to the reference; demonstrates load balancing + autoscaling explicitly.
- We manage EC2/AMI/bootstrap (`user_data.sh`) ourselves.
- `terraform apply` creates **billable** resources (EC2, ALB) — only run with explicit
  approval. Default region `ap-south-1` (CloudPlay's default), overridable via variable.
