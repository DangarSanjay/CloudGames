output "alb_dns_name" {
  description = "Public URL of the load balancer (the app entry point)"
  value       = aws_lb.app.dns_name
}

output "dynamodb_table" {
  description = "Session table name"
  value       = aws_dynamodb_table.sessions.name
}

output "health_check_url" {
  description = "ALB health endpoint"
  value       = "http://${aws_lb.app.dns_name}/health"
}
