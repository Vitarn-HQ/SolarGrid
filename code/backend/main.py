from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="SolarGrid API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EnergyProducer(BaseModel):
    id: int
    name: str
    capacity: float
    available: float
    price: float
    rating: float
    location: str

class Transaction(BaseModel):
    id: int
    producer_id: int
    consumer_id: str
    amount: float
    price: float
    timestamp: str

class PurchaseRequest(BaseModel):
    producer_id: int
    amount: float
    consumer_id: str

@app.get("/")
async def root():
    return {"message": "SolarGrid API - Solar Energy Sharing Marketplace", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/producers", response_model=List[EnergyProducer])
async def get_producers():
    producers = [
        {"id": 1, "name": "Solar Home A", "capacity": 5.2, "available": 3.8, "price": 0.12, "rating": 4.8, "location": "District A"},
        {"id": 2, "name": "Solar Home B", "capacity": 4.0, "available": 2.5, "price": 0.10, "rating": 4.5, "location": "District B"},
        {"id": 3, "name": "Solar Farm C", "capacity": 15.0, "available": 8.2, "price": 0.08, "rating": 4.9, "location": "District C"},
        {"id": 4, "name": "Solar Home D", "capacity": 3.5, "available": 1.2, "price": 0.11, "rating": 4.2, "location": "District D"},
    ]
    return producers

@app.get("/api/producers/{producer_id}", response_model=EnergyProducer)
async def get_producer(producer_id: int):
    producers = await get_producers()
    for producer in producers:
        if producer["id"] == producer_id:
            return producer
    raise HTTPException(status_code=404, detail="Producer not found")

@app.post("/api/purchase")
async def purchase_energy(request: PurchaseRequest):
    return {
        "message": "Energy purchased successfully",
        "transaction_id": random.randint(10000, 99999),
        "amount": request.amount,
        "total_cost": request.amount * 0.10,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/transactions", response_model=List[Transaction])
async def get_transactions():
    transactions = []
    for i in range(10):
        transactions.append(Transaction(
            id=i,
            producer_id=random.randint(1, 4),
            consumer_id=f"user_{random.randint(100, 999)}",
            amount=random.uniform(1, 10),
            price=random.uniform(0.08, 0.12),
            timestamp=datetime.now().isoformat()
        ))
    return transactions

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_capacity": 27.7,
        "total_available": 15.7,
        "active_producers": 4,
        "avg_price": 0.10,
        "co2_saved": 245,
        "trees_equivalent": 12
    }

@app.post("/api/producers", response_model=EnergyProducer)
async def register_producer(producer: dict):
    return EnergyProducer(
        id=random.randint(1000, 9999),
        name=producer.get("name", ""),
        capacity=producer.get("capacity", 0),
        available=producer.get("capacity", 0),
        price=producer.get("price", 0.10),
        rating=5.0,
        location=producer.get("location", "")
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
