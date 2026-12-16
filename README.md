# IT System Status Dashboard

ITM 350 - Individual DevOps Final Project

Author: Tristan Knudson

## Overview

A containerized Node.js and Express demonstration
application deployed to AWS EC2 through an automated
CI/CD pipeline.

## Technologies

- Node.js and Express
- Jest and Supertest
- Docker and Docker Hub
- GitHub Actions
- Terraform
- Amazon EC2

## Run Locally

npm ci
npm start

Open http://localhost:8080

## Automated Testing

npm test

The project includes unit and integration tests.

## CI/CD Pipeline

1. GitHub Actions checks out the source code.
2. Dependencies are installed.
3. Automated tests are executed.
4. A Docker image is built and published to Docker Hub.
5. The release workflow uses Terraform to provision AWS.
6. EC2 launches the Docker container.
7. The application health endpoint is verified.

## Application Endpoints

- / - System status dashboard
- /health - JSON application status

## Deployment Limitations

AWS Academy credentials are temporary.
The application may become unavailable when the lab ends.
Terraform state must be restored before repeated deployments.

## Source Control

The main branch is protected and subsequent changes
are submitted through feature branches and pull requests.
