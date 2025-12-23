# Multi-Tenant SaaS Platform – Project & Task Management

This project is a **multi-tenant SaaS backend application** built as part of the **Global Placement Program (GPP)** task.

It supports:
- Tenant-based authentication
- Project management
- Task management
- Secure JWT-based APIs
- Dockerized backend and PostgreSQL database

---

## 🚀 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **ORM:** Sequelize
- **Authentication:** JWT, bcrypt
- **Containerization:** Docker, Docker Compose

---

## 🧱 Architecture Overview

- Each **Tenant** has its own users, projects, and tasks
- JWT contains `tenant_id` to enforce tenant isolation
- All protected APIs validate both authentication and tenant access

**High-level flow:**

Client → Auth API → JWT → Protected APIs → Database

---

## 📦 Project Structure

---

## ⚙️ Setup Instructions (Docker – Recommended)

### 1️⃣ Prerequisites
- Docker
- Docker Compose

### 2️⃣ Clone Repository
```bash
git clone <your-repo-url>
cd multi-tenant-saas
