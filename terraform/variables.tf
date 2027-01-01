variable "aws_region" {
  description = "AWS region where CloudGames infrastructure will be deployed"
  type        = string
  default     = "ap-south-1"
}

variable "project" {
  description = "Name prefix for all resources"
  type        = string
  default     = "cloudgames"
}

variable "instance_type" {
  description = "EC2 instance type for the backend"
  type        = string
  default     = "t3.micro"
}

variable "ami_id" {
  description = "AMI for EC2 instances. Empty = latest Amazon Linux 2023 (looked up)."
  type        = string
  default     = ""
}

variable "asg_min_size" {
  type    = number
  default = 1
}

variable "asg_max_size" {
  type    = number
  default = 3
}

variable "asg_desired_capacity" {
  type    = number
  default = 2
}

variable "dynamodb_table_name" {
  description = "DynamoDB table for game sessions"
  type        = string
  default     = "cloudgames-sessions"
}

variable "app_repo_url" {
  description = "Git URL the EC2 bootstrap clones to run the backend"
  type        = string
  default     = "https://github.com/DangarSanjay0111/CloudGames.git"
}

variable "vpc_id" {
  description = "VPC to deploy into. Empty = use the account's default VPC."
  type        = string
  default     = ""
}
# Never hardcode secrets in Terraform files
# Never hardcode secrets in Terraform files

variable "github_token" {
  type      = string
  sensitive = true
}

variable "github_token" {
  type      = string
  sensitive = true
}
