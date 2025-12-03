from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict
import uvicorn
 
app = FastAPI()
 
# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 
# In-memory dictionary storage
data_store: Dict[str, dict] = {}
 
# Pydantic models for request/response
class DataItem(BaseModel):
    key: str
    value: dict
 
class DataUpdate(BaseModel):
    value: dict
 
@app.get("/")
async def root():
    return {"message": "FastAPI Backend is running"}
 
@app.get("/data")
async def get_all_data():
    """Get all data from the dictionary"""
    return {"data": data_store}
 
@app.get("/data/{key}")
async def get_data_by_key(key: str):
    """Get data by specific key"""
    if key not in data_store:
        raise HTTPException(status_code=404, detail=f"Key '{key}' not found")
    return {"key": key, "value": data_store[key]}
 
@app.post("/data")
async def create_data(item: DataItem):
    """Create new data entry"""
    if item.key in data_store:
        raise HTTPException(status_code=400, detail=f"Key '{item.key}' already exists")
    data_store[item.key] = item.value
    return {"message": "Data created successfully", "key": item.key, "value": item.value}
 
@app.put("/data/{key}")
async def update_data(key: str, update: DataUpdate):
    """Update existing data entry"""
    if key not in data_store:
        raise HTTPException(status_code=404, detail=f"Key '{key}' not found")
    data_store[key] = update.value
    return {"message": "Data updated successfully", "key": key, "value": update.value}
 
@app.delete("/data/{key}")
async def delete_data(key: str):
    """Delete data entry"""
    if key not in data_store:
        raise HTTPException(status_code=404, detail=f"Key '{key}' not found")
    deleted_value = data_store.pop(key)
    return {"message": "Data deleted successfully", "key": key, "value": deleted_value}
 
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
 