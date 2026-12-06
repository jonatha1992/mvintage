from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_version_json_contract(monkeypatch):
    monkeypatch.setenv("GIT_SHA", "abcdef123456")
    monkeypatch.setenv("BUILD_DATE", "2026-12-06T15:00:00Z")
    res = client.get("/version.json")
    assert res.status_code == 200
    data = res.json()
    assert data["sha"] == "abcdef1"
    assert data["commit"] == "abcdef1"
    assert data["fecha"] == "2026-12-06T15:00:00Z"
    assert data["builtAt"] == "2026-12-06T15:00:00Z"
    assert data["version"]
