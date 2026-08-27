# 🚀 Production-Grade Kubernetes Platform

A lightweight, production-style Kubernetes platform built with **K3s on Red Hat Enterprise Linux 9.8**, designed to demonstrate containerization, Kubernetes deployments, services, ingress routing, health checks, and resource optimization on a low-resource computer.

> **Note:** This project was optimized to run comfortably on a small local environment without requiring AWS infrastructure.

---

## 📌 Project Overview

This project demonstrates how multiple microservices can be deployed and exposed through Kubernetes using a centralized **Traefik Ingress Controller**.

The platform currently contains:

* Web Service
* API Service
* Authentication Service
* Payment Service
* Kubernetes Services
* Traefik Ingress
* Health Checks
* Kubernetes resource requests and limits
* K3s lightweight Kubernetes
* Containerized Node.js applications

The project was specifically optimized for a system with approximately **6.4 GiB RAM and 26 GiB available root storage**.

---

## 🏗️ Architecture

```text
                         Internet / Client
                                |
                                |
                         192.168.209.135
                                |
                         Traefik Ingress
                                |
              +-----------------+-----------------+
              |                 |                 |
              v                 v                 v
          web.local         api.local        auth.local
              |                 |                 |
              v                 v                 v
        web-service       api-service       auth-service
              |                 |                 |
              v                 v                 v
          Web Pod            API Pod          Auth Pod


                         Payment Service
                                |
                                v
                         payment-service
                                |
                             Payment Pod
```

### Current routing

| Host         | Service      | Endpoint  |
| ------------ | ------------ | --------- |
| `web.local`  | Web Service  | `/health` |
| `api.local`  | API Service  | `/health` |
| `auth.local` | Auth Service | `/health` |

---

## 🛠️ Technology Stack

### Operating System

* Red Hat Enterprise Linux 9.8
* Linux Kernel 5.14

### Container & Kubernetes

* K3s
* Kubernetes
* containerd
* Podman
* Traefik
* kubectl

### Application

* Node.js
* JavaScript
* HTTP APIs

### Kubernetes Components

* Deployments
* ClusterIP Services
* Ingress
* Readiness Probes
* Liveness Probes
* Resource Requests
* Resource Limits

---

## 📂 Project Structure

```text
production-eks-platform/
│
├── apps/
│   ├── web/
│   │   ├── Containerfile
│   │   ├── package.json
│   │   └── server.js
│   │
│   ├── api/
│   │   ├── Containerfile
│   │   ├── package.json
│   │   └── server.js
│   │
│   ├── auth/
│   │   ├── Containerfile
│   │   ├── package.json
│   │   └── server.js
│   │
│   └── payment/
│       ├── Containerfile
│       ├── package.json
│       └── server.js
│
├── kubernetes/
│   ├── deployments/
│   │   ├── web.yaml
│   │   ├── api.yaml
│   │   ├── auth.yaml
│   │   └── payment.yaml
│   │
│   ├── services/
│   │   ├── web.yaml
│   │   ├── api.yaml
│   │   └── auth.yaml
│   │
│   └── ingress/
│       ├── web.yaml
│       ├── api-ingress.yaml
│       └── auth-ingress.yaml
│
└── README.md
```

---

## ⚙️ Kubernetes Configuration

To keep the project lightweight, each application runs with **one replica**.

```yaml
replicas: 1
```

Resource configuration is also limited.

Example:

```yaml
resources:
  requests:
    cpu: 100m
    memory: 128Mi
  limits:
    cpu: 500m
    memory: 256Mi
```

This prevents individual containers from consuming excessive system resources.

---

## ❤️ Health Checks

The applications expose a health endpoint:

```text
/health
```

Kubernetes uses this endpoint for:

* Liveness Probe
* Readiness Probe

Example:

```yaml
livenessProbe:
  httpGet:
    path: /health
    port: http
  initialDelaySeconds: 10
  periodSeconds: 20

readinessProbe:
  httpGet:
    path: /health
    port: http
  initialDelaySeconds: 5
  periodSeconds: 10
```

---

## 🚀 Deployment

### 1. Start K3s

Check the Kubernetes node:

```bash
kubectl get nodes -o wide
```

Expected result:

```text
NAME                    STATUS   ROLES           VERSION
localhost.localdomain   Ready    control-plane   v1.36.3+k3s1
```

---

### 2. Deploy Applications

From the project directory:

```bash
cd ~/production-eks-platform
```

Apply deployments:

```bash
kubectl apply -f kubernetes/deployments/
```

Apply services:

```bash
kubectl apply -f kubernetes/services/
```

Apply ingress:

```bash
kubectl apply -f kubernetes/ingress/
```

---

## 🔍 Verify Deployments

```bash
kubectl get deployments -n production
```

Expected:

```text
NAME      READY   UP-TO-DATE   AVAILABLE
api       1/1     1            1
auth      1/1     1            1
payment   1/1     1            1
web       1/1     1            1
```

---

## 🔍 Verify Pods

```bash
kubectl get pods -n production
```

Expected:

```text
api       1/1   Running
auth      1/1   Running
payment   1/1   Running
web       1/1   Running
```

---

## 🌐 Verify Services

```bash
kubectl get svc -n production
```

Example:

```text
NAME           TYPE        CLUSTER-IP
api-service    ClusterIP   ...
auth-service   ClusterIP   ...
web-service    ClusterIP   ...
```

---

## 🌍 Verify Ingress

```bash
kubectl get ingress -n production
```

Current configuration:

```text
NAME           CLASS     HOSTS
api-ingress    traefik   api.local
auth-ingress   traefik   auth.local
web-ingress    traefik   web.local
```

Ingress address:

```text
192.168.209.135
```

---

## 🧪 Health Check Testing

### Web

```bash
curl -H "Host: web.local" http://192.168.209.135/health
```

Response:

```json
{"status":"healthy"}
```

### API

```bash
curl -H "Host: api.local" http://192.168.209.135/health
```

Response:

```json
{"status":"healthy"}
```

### Auth

```bash
curl -H "Host: auth.local" http://192.168.209.135/health
```

Response:

```json
{"status":"healthy"}
```

---

## 📊 Resource Usage

The platform was optimized for a low-resource local environment.

Current system:

```text
RAM:       6.4 GiB
Swap:      3.0 GiB
Disk:      26 GiB root filesystem
```

Current Kubernetes node usage:

```text
CPU:       ~314m
CPU Usage: ~7%
Memory:    ~2496 Mi
Memory:    ~37%
```

K3s storage usage:

```text
/var/lib/rancher/k3s
~1.8G
```

Check resources yourself:

```bash
kubectl top node
```

```bash
kubectl top pods -A
```

```bash
free -h
```

```bash
df -h
```

---

## 📦 Application Resource Usage

Approximate observed memory usage:

| Application | Memory |
| ----------- | -----: |
| Web         | ~19 Mi |
| API         | ~23 Mi |
| Auth        | ~21 Mi |
| Payment     | ~81 Mi |

System components such as CoreDNS, Traefik, Metrics Server, and the K3s control plane consume additional memory.

---

## 💡 Resource Optimization

The original project configuration was consuming unnecessary resources because multiple replicas and HPAs were configured.

The project was optimized by:

* Reducing application replicas to `1`
* Removing unnecessary HPAs
* Keeping CPU requests low
* Keeping memory requests low
* Keeping CPU limits controlled
* Keeping memory limits controlled
* Using lightweight K3s instead of a full Kubernetes distribution
* Using lightweight Node.js services
* Removing unnecessary Kubernetes configuration

### Before

```text
Web       2 replicas
API       2 replicas
Auth      2 replicas
Payment   2 replicas

HPA       Enabled
```

### After

```text
Web       1 replica
API       1 replica
Auth      1 replica
Payment   1 replica

HPA       Removed
```

This makes the project much more suitable for a local laptop or VM with limited RAM.

---

## 🔄 Useful Kubernetes Commands

### Check everything

```bash
kubectl get all -n production
```

### Watch pods

```bash
kubectl get pods -n production -w
```

### Check node resources

```bash
kubectl top node
```

### Check pod resources

```bash
kubectl top pods -n production
```

### Describe deployment

```bash
kubectl describe deployment api -n production
```

### Check logs

```bash
kubectl logs -n production deployment/api
```

### Check ingress

```bash
kubectl get ingress -n production
```

### Check services

```bash
kubectl get svc -n production
```

---

## 🧹 Project Cleanup

Check unused Kubernetes resources:

```bash
kubectl get all -A
```

Check container images:

```bash
podman images
```

Check K3s storage:

```bash
du -sh /var/lib/rancher/k3s
```

Check disk:

```bash
df -h
```

---

## 🔐 Current Environment

This project currently runs as a **local Kubernetes environment**.

```text
OS:
Red Hat Enterprise Linux 9.8

Kubernetes:
K3s v1.36.3+k3s1

Container Runtime:
containerd

Node:
localhost.localdomain

Node IP:
192.168.209.135
```

---

## 📈 Project Learning Objectives

This project demonstrates practical knowledge of:

* Linux administration
* Containerization
* Kubernetes
* K3s
* Deployments
* Replica management
* Kubernetes Services
* Ingress
* Traefik
* Health checks
* Readiness probes
* Liveness probes
* Resource management
* Pod troubleshooting
* Kubernetes networking
* Git
* GitHub
* DevOps practices

---

## 🧑‍💻 Git Workflow

Check repository status:

```bash
git status
```

Add changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Update Kubernetes configuration"
```

Push:

```bash
git push origin main
```

The repository is maintained using Git and GitHub.

---

## 🎯 Future Improvements

Possible future enhancements:

* CI/CD pipeline with Jenkins
* GitOps with Argo CD
* Prometheus monitoring
* Grafana dashboards
* Centralized logging
* TLS/HTTPS
* Kubernetes RBAC
* Network Policies
* Secrets management
* Persistent storage
* Automated testing
* Production AWS EKS deployment

These features can be added later when sufficient system resources are available.

---

## 👨‍💻 Author

**Sahil Vaishnav**

DevOps / Cloud / Linux Enthusiast

Skills demonstrated in this project:

`Linux` · `Kubernetes` · `K3s` · `Docker/Podman` · `AWS` · `Git` · `GitHub` · `Traefik` · `CI/CD`

---

## ⭐ Project Status

**Status: Completed – Lightweight Kubernetes Platform**

The current environment successfully runs:

```text
✅ K3s Kubernetes Cluster
✅ Traefik Ingress
✅ Web Service
✅ API Service
✅ Auth Service
✅ Payment Service
✅ Kubernetes Deployments
✅ ClusterIP Services
✅ Health Checks
✅ Readiness Probes
✅ Liveness Probes
✅ Resource Optimization
✅ GitHub Version Control
```

---

## 📌 Repository

**GitHub Repository:**
`sahilvaishnav/-production-eks-platform`

If you find this project useful, consider giving the repository a ⭐.

