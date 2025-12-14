# Dockerized 3-Tier Web Application

A full-stack **3-tier web application** built using **Docker Compose**.  
This project demonstrates how to run a frontend, backend, and database as **separate Docker containers** and make them communicate with each other.

---

## 🏗 Architecture

Browser
↓
Frontend (Nginx)
↓
Backend (Node.js / Express)
↓
MySQL Database


---

## 🧰 Tech Stack

- Docker & Docker Compose
- Nginx (Frontend)
- Node.js & Express (Backend)
- MySQL (Database)
- HTML, CSS, JavaScript

---

## 🚀 Features

- Multi-container Docker setup
- REST APIs for storing and fetching data
- Persistent MySQL database using Docker volumes
- Clean and responsive UI
- Backend uses MySQL connection pooling

---

## 📂 Project Structure

Docker_3_Tier_project/
├── frontend/
│ ├── Dockerfile
│ ├── index.html
│ ├── style.css
│ └── script.js
│
├── backend/
│ ├── Dockerfile
│ ├── index.js
│ ├── db.js
│ └── package.json
│
├── screenshots/
│ ├── Dashboard.png
│ └── users.png
│
├── docker-compose.yml
├── README.md
└── .gitignore

---

## ▶️ How to Run

### Prerequisites
- Docker
- Docker Compose

### Steps

```bash
docker compose up --build



