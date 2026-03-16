from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Fridge Vision AI MVP API")

# Setup CORS for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InventoryItem(BaseModel):
    id: str
    name: str
    category: str
    expiry_date: Optional[str] = None

class Recipe(BaseModel):
    id: str
    title: str
    image: Optional[str] = None
    match_percentage: int

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/scan-photos")
def scan_photos():
    # Placeholder for AI analysis
    return {"status": "success", "detected_items": ["apple", "milk", "eggs"]}

@app.get("/inventory")
def get_inventory():
    return {
        "fridge": [
            {"id": "1", "name": "Milk", "category": "Dairy", "expiry_date": "2026-03-20"},
            {"id": "2", "name": "Apple", "category": "Produce", "expiry_date": "2026-03-25"}
        ],
        "pantry": [
            {"id": "3", "name": "Pasta", "category": "Dry Goods", "expiry_date": "2027-01-01"}
        ]
    }

@app.post("/generate-recipes")
def generate_recipes():
    return {
        "recipes": [
            {"id": "r1", "title": "Apple Cinnamon Oatmeal", "match_percentage": 90},
            {"id": "r2", "title": "Creamy Pasta", "match_percentage": 75}
        ]
    }

@app.get("/favorites")
def get_favorites():
    return {
        "favorites": [
            {"id": "r1", "title": "Apple Cinnamon Oatmeal", "match_percentage": 90}
        ]
    }

@app.get("/shopping-list")
def get_shopping_list():
    return {
        "items": [
            {"id": "s1", "name": "Eggs"},
            {"id": "s2", "name": "Bread"}
        ]
    }
