from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str

@router.post("/login")
async def login(request: LoginRequest):
    return {
        "token": "dummy-jwt-token-for-testing",
        "email": request.email,
        "message": "Login successful"
    }

@router.post("/register")
async def register(request: RegisterRequest):
    return {
        "message": f"Account created for {request.name}",
        "email": request.email
    }