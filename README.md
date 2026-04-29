# DevOps Pipeline Demo

This repository is a complete, interview-ready DevOps sample project that demonstrates:

- A simple web app
- Docker containerization
- Docker Compose orchestration
- CI/CD automation with GitHub Actions
- Infrastructure provisioning with Terraform (AWS EC2)

## 1) Application

- Runtime: Node.js + Express
- Endpoints:
  - `GET /` returns a hello message
  - `GET /health` returns app health status
- Tests: Jest + Supertest

### Run locally (without Docker)

```bash
npm install
npm test
npm start
```

App runs at `http://localhost:3000`.

## 2) Dockerfile

`Dockerfile` creates a production image for the app:

- Uses `node:20-alpine`
- Installs dependencies
- Copies app source
- Exposes port `3000`
- Starts app with `npm start`

Build + run:

```bash
docker build -t devops-pipeline-demo:local .
docker run -p 3000:3000 devops-pipeline-demo:local
```

## 3) Docker Compose

`docker-compose.yml` defines one service:

- `web` service built from local `Dockerfile`
- Maps `3000:3000`

Run with:

```bash
docker compose up -d --build
```

## 4) CI/CD Pipeline (GitHub Actions)

Workflow file: `.github/workflows/ci-cd.yml`

### CI (Build + Test)

On pull requests and pushes to `main`, pipeline:

1. Checks out code
2. Installs Node dependencies
3. Runs tests (`npm test`)
4. Builds Docker image

### CD (Deploy)

On push to `main`, pipeline deploys to EC2 over SSH **if secrets are configured**:

- `EC2_HOST`
- `EC2_USERNAME`
- `EC2_SSH_KEY` (private key)

If these are missing, deploy step is skipped safely with a message.

## 5) Terraform Infrastructure

Terraform code is in `terraform/` and provisions:

- AWS Security Group (SSH + port 3000)
- AWS EC2 instance
- Outputs with public IP and DNS

Files:

- `terraform/main.tf` - AWS provider + resources
- `terraform/variables.tf` - input variables
- `terraform/outputs.tf` - useful outputs
- `terraform/terraform.tfvars.example` - sample variable values

### Terraform usage

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your values (AMI, key pair, etc.)
terraform init
terraform plan
terraform apply
```

## 6) End-to-end flow

1. Developer pushes code to GitHub
2. GitHub Actions runs tests and Docker build
3. If on `main`, pipeline deploys latest app to EC2 via Docker Compose
4. App is reachable on EC2 public IP at port `3000`

## 7) Interview talking points

When presenting this project in interviews, highlight:

- How CI gates quality with tests before deployment
- How Docker guarantees consistent runtime
- How Compose simplifies service lifecycle on VM
- How Terraform provides repeatable, versioned infrastructure
- How secrets are used for secure deployment automation
