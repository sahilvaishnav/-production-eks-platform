# Production-Grade Kubernetes Platform

A production-inspired Kubernetes platform implemented locally on
Red Hat Enterprise Linux 9.8 using K3s.

## Objective

Build a secure, scalable, multi-application Kubernetes platform with:

- Kubernetes
- NGINX Ingress
- Helm
- RBAC
- HPA
- Prometheus
- Grafana
- Containerized applications
- Git-based deployment workflow

## Environment

- RHEL 9.8
- K3s v1.36.3+k3s1
- kubectl
- Helm
- Git
- Podman
- containerd

## Applications

- Web Application
- API Service
- Auth Service
- Payment Service

## Architecture

RHEL 9.8
  |
  +-- K3s
       |
       +-- NGINX Ingress
       |
       +-- Web Application
       |
       +-- API Service
       |
       +-- Auth Service
       |
       +-- Payment Service
       |
       +-- HPA
       |
       +-- Prometheus
       |
       +-- Grafana

## AWS Production Mapping

This project is intentionally implemented locally to avoid AWS
infrastructure charges.

| AWS Production | Local Implementation |
|---|---|
| Amazon EKS | K3s |
| EC2 | RHEL VM |
| AWS ALB | NGINX Ingress |
| CloudWatch | Prometheus + Grafana |
| EBS | Local Kubernetes storage |
| IAM/RBAC | Kubernetes RBAC |
| ECR | Podman/local registry |

## Current Status

- [x] RHEL 9.8 prepared
- [x] AWS CLI installed
- [x] kubectl installed
- [x] Helm installed
- [x] Git configured
- [x] K3s installed
- [x] Kubernetes node Ready
- [ ] NGINX Ingress
- [ ] Applications
- [ ] Helm charts
- [ ] HPA
- [ ] RBAC
- [ ] Prometheus
- [ ] Grafana
- [ ] Testing
