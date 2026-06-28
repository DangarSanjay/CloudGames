#!/bin/bash
# EC2 bootstrap for the CloudGames FastAPI backend (Amazon Linux 2023).
# Templated by Terraform: ${aws_region}, ${dynamodb_table}, ${app_repo_url}.
set -euxo pipefail

dnf update -y
dnf install -y python3 python3-pip git

APP_DIR=/opt/cloudgames
git clone "${app_repo_url}" "$APP_DIR" || (cd "$APP_DIR" && git pull)
cd "$APP_DIR/Server"

pip3 install -r requirements.txt

# systemd unit so uvicorn restarts on failure / reboot.
cat >/etc/systemd/system/cloudgames.service <<UNIT
[Unit]
Description=CloudGames FastAPI backend
After=network.target

[Service]
WorkingDirectory=$APP_DIR/Server
Environment=AWS_REGION=${aws_region}
Environment=DYNAMODB_TABLE=${dynamodb_table}
ExecStart=/usr/local/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
UNIT

systemctl daemon-reload
systemctl enable --now cloudgames.service
