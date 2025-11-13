🧩 User–Order Microservices System

A fully containerized Python + React microservices architecture demonstrating real-world service separation, API gateway routing, and Docker-based orchestration.

🚀 Features
🧍 Users Service

Create and fetch users

Python (FastAPI/Flask)

Port: 8000

📦 Orders Service

Create and fetch orders

Python (FastAPI/Flask)

Port: 8001

🔗 API Gateway

Single entry point

Forwards requests to appropriate service

Port: 8002

🎨 Frontend

React + Vite UI

Calls only the Gateway

Port: 5173

🧱 Architecture Overview
                         ┌─────────────────┐
                         │    Frontend     │
                         │  React + Vite   │
                         └───────┬─────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │     Gateway      │
                        └───┬───────────┬──┘
                            │           │
                ┌───────────▼──┐   ┌───▼─────────┐
                │ Users Service │   │ Orders Svc  │
                └───────────────┘   └─────────────┘