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

docker compose up --build
Open your browser and go to:http://localhost:8080

<img width="1917" height="920" alt="Dashboard" src="https://github.com/user-attachments/assets/73aca560-ac8b-4774-a539-f21c4d530cf5" />



<img width="1919" height="905" alt="users" src="https://github.com/user-attachments/assets/ef16f1de-1f2f-40e6-904d-9b8e1e8de0bc" />
