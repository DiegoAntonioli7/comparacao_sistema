from fastapi import FastAPI
import time

app = FastAPI()

@app.get("/test")
def read_root():
    return {
        "message": "Hello from FastAPI",
        "timestamp": int(time.time() * 1000)
    }