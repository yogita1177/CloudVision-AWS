from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from auth import verify_password, create_access_token
from db import fake_users_db

app = FastAPI()

# ✅ Fix 1: Use explicit origin instead of "*" when allow_credentials=True
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # 👈 Replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ✅ Fix 2: Added response_model via a TypedDict-style response schema
class TokenResponse(BaseModel):
    access_token: str
    token_type: str


class LoginRequest(BaseModel):
    email: str
    password: str


# ✅ Fix 3: Made the endpoint async for non-blocking performance
@app.post("/auth/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    user = fake_users_db.get(request.email)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(request.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": request.email})

    return {"access_token": token, "token_type": "bearer"}
