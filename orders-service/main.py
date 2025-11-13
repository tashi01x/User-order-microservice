from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Orders Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

orders = [
    {"order_id": 101, "user_id": 1, "item": "Laptop", "price": 1200},
    {"order_id": 102, "user_id": 1, "item": "Mouse", "price": 25},
    {"order_id": 103, "user_id": 2, "item": "Keyboard", "price": 45},
]

@app.get("/orders")
def get_orders():
    return orders

@app.get("/orders/{user_id}")
def get_orders_for_user(user_id: int):
    return [o for o in orders if o["user_id"] == user_id]
