terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

variable "image_tag" {
  type = string
}

data "aws_vpc" "default" {
  default = true
}

data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-2023.*-kernel-6.1-x86_64"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

resource "aws_security_group" "web" {
  name_prefix = "devops-final-"
  description = "Allow public HTTP access"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "app" {
  ami                         = data.aws_ami.amazon_linux.id
  instance_type               = "t3.micro"
  vpc_security_group_ids      = [aws_security_group.web.id]
  associate_public_ip_address = true
  user_data_replace_on_change = true

  user_data = <<-SCRIPT
    #!/bin/bash
    set -e
    dnf install -y docker
    systemctl enable --now docker
    docker pull warheadtris/devops-final-project:${var.image_tag}
    docker run -d --restart unless-stopped --name devops-final -p 80:8080 warheadtris/devops-final-project:${var.image_tag}
  SCRIPT

  metadata_options {
    http_tokens = "required"
  }

  tags = {
    Name = "ITM350-DevOps-Final"
  }
}

output "application_url" {
  value = "http://${aws_instance.app.public_ip}"
}
