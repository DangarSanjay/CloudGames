# CloudGames — Terraform

Provisions the AWS infrastructure for CloudGames, mirroring the CloudPlay topology:
**DynamoDB → IAM → EC2 (launch template) → ALB → Auto Scaling Group**.

## What gets created
| Resource | Purpose |
|----------|---------|
| `aws_dynamodb_table.sessions` | Session store (`cloudgames-sessions`), PAY_PER_REQUEST, TTL on |
| `aws_iam_role` + instance profile | Least-privilege DynamoDB access for EC2 |
| `aws_security_group` (alb, app) | ALB open on :80; instances accept :8000 from ALB only |
| `aws_launch_template` | Boots backend via `user_data.sh` (systemd + uvicorn) |
| `aws_lb` + target group + listener | ALB, health check `/health:8000` |
| `aws_autoscaling_group` + policy | 1–3 instances, target-tracking on ALB request count |

Uses the account's **default VPC + subnets** unless you set `vpc_id`.

## Prerequisites
- Terraform ≥ 1.5, AWS CLI configured (`aws configure`)
- A default VPC in the target region (or supply `-var vpc_id=...`)
- `app_repo_url` reachable by EC2 (defaults to the public CloudGames repo)

## Usage
```bash
cd terraform
terraform init
terraform validate
terraform plan                      # review — creates billable resources
terraform apply                     # type 'yes' to deploy

terraform output alb_dns_name       # public URL
curl "$(terraform output -raw health_check_url)"   # -> {"status":"ok",...}
```

Point the frontend at the ALB by building with:
```bash
cd ../frontend
VITE_API_BASE_URL="http://<alb_dns_name>" npm run build
```

## Tear down
```bash
terraform destroy
```

## Notes
- Default region `ap-south-1` (override `-var aws_region=...`).
- `t3.micro` default; bump `instance_type` for real load.
- ALB serves HTTP only. For HTTPS, add an ACM cert + a :443 listener.
- New instances `git clone` the repo and `pip install` at boot; for faster scaling,
  bake an AMI with deps preinstalled (then set `ami_id`).
