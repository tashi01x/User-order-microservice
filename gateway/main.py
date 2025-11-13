from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
import requests

app = FastAPI(title="Gateway Service")

# allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# IMPORTANT: use docker DNS, not localhost
USERS_SERVICE_URL = os.getenv("USERS_SERVICE_URL", "http://users-service:8000")
ORDERS_SERVICE_URL = os.getenv("ORDERS_SERVICE_URL", "http://orders-service:8001")

@app.get("/user-orders/{user_id}")
def get_user_and_orders(user_id: int):
    user_resp = requests.get(f"{USERS_SERVICE_URL}/users/{user_id}")
    orders_resp = requests.get(f"{ORDERS_SERVICE_URL}/orders/{user_id}")

    return {
        "user": user_resp.json(),
        "orders": orders_resp.json()
    }
