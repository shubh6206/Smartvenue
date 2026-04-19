from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_landing():
    response = client.get("/")
    assert response.status_code == 200

def test_read_chat():
    response = client.get("/chat")
    assert response.status_code == 200

def test_read_admin():
    response = client.get("/admin")
    assert response.status_code == 200
