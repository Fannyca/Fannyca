"""Backend test suite for Martí Riba portfolio API."""
import os
import pytest
import requests
from pathlib import Path

# Load REACT_APP_BACKEND_URL from frontend .env
FRONTEND_ENV = Path("/app/frontend/.env")
BASE_URL = None
for line in FRONTEND_ENV.read_text().splitlines():
    if line.startswith("REACT_APP_BACKEND_URL="):
        BASE_URL = line.split("=", 1)[1].strip().strip('"').rstrip("/")
        break
assert BASE_URL, "REACT_APP_BACKEND_URL missing"

API = f"{BASE_URL}/api"
ADMIN_EMAIL = "admin@martiriba.com"
ADMIN_PASSWORD = "MartiRiba2026!"


@pytest.fixture(scope="session")
def public_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_session():
    """Logs in once and reuses cookies for admin tests."""
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    return s


# -------- Sanity --------
class TestSanity:
    def test_root(self, public_client):
        r = public_client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# -------- Public artworks --------
class TestArtworks:
    def test_list_artworks_returns_10_seeded(self, public_client):
        r = public_client.get(f"{API}/artworks")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 10, f"Expected >=10 artworks, got {len(data)}"
        titles = [a["title"] for a in data]
        for pdf_t in ["Quentin Tarantino", "Woody Allen", "Greta Garbo",
                      "Nicole Kidman", "Morgan Freeman", "Peter Jackson"]:
            assert pdf_t in titles, f"Missing seeded artwork: {pdf_t}"
        # sorted by order ascending for first 6
        first6 = data[:6]
        orders = [a["order"] for a in first6]
        assert orders == sorted(orders), f"Artworks not sorted by order: {orders}"


# -------- Contact form --------
class TestContact:
    def test_post_contact_valid(self, public_client):
        payload = {
            "name": "TEST_Contact User",
            "email": "test_contact@example.com",
            "subject": "TEST subject",
            "message": "Hello from automated test",
        }
        r = public_client.post(f"{API}/contact", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and len(data["id"]) > 0
        assert data["email"] == payload["email"]
        assert data["name"] == payload["name"]

    def test_post_contact_invalid_email(self, public_client):
        r = public_client.post(f"{API}/contact", json={
            "name": "X", "email": "not-an-email", "message": "x"
        })
        assert r.status_code == 422


# -------- Auth --------
class TestAuth:
    def test_login_success_sets_cookies(self, public_client):
        s = requests.Session()
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"
        # cookies set
        cookie_names = [c.name for c in s.cookies]
        assert "access_token" in cookie_names
        assert "refresh_token" in cookie_names

    def test_login_wrong_password(self, public_client):
        r = public_client.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
        assert r.status_code == 401

    def test_me_without_cookie(self, public_client):
        r = requests.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_me_with_cookie(self, admin_session):
        r = admin_session.get(f"{API}/auth/me")
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"


# -------- Admin CRUD --------
class TestAdminArtworkCRUD:
    created_id = None

    def test_create_artwork_unauthorized(self, public_client):
        r = requests.post(f"{API}/admin/artworks", json={
            "title": "TEST", "image_url": "http://x/a.jpg"
        })
        assert r.status_code == 401

    def test_create_artwork_authorized(self, admin_session):
        payload = {
            "title": "TEST_Artwork",
            "subject": "Tester",
            "category": "editorial",
            "image_url": "https://example.com/test.jpg",
            "description": "auto-created",
            "year": 2026,
            "order": 99,
        }
        r = admin_session.post(f"{API}/admin/artworks", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["title"] == "TEST_Artwork"
        assert "id" in data
        TestAdminArtworkCRUD.created_id = data["id"]

    def test_update_artwork(self, admin_session):
        aid = TestAdminArtworkCRUD.created_id
        assert aid, "create test must run first"
        r = admin_session.put(f"{API}/admin/artworks/{aid}",
                              json={"title": "TEST_Artwork_Updated"})
        assert r.status_code == 200, r.text
        assert r.json()["title"] == "TEST_Artwork_Updated"
        # verify via public GET
        lst = admin_session.get(f"{API}/artworks").json()
        match = [a for a in lst if a["id"] == aid]
        assert match and match[0]["title"] == "TEST_Artwork_Updated"

    def test_admin_messages_includes_created(self, admin_session):
        r = admin_session.get(f"{API}/admin/messages")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # the previously created contact test message should be present
        emails = [m["email"] for m in data]
        assert "test_contact@example.com" in emails

    def test_delete_artwork(self, admin_session):
        aid = TestAdminArtworkCRUD.created_id
        assert aid
        r = admin_session.delete(f"{API}/admin/artworks/{aid}")
        assert r.status_code == 200, r.text
        # verify removal
        lst = admin_session.get(f"{API}/artworks").json()
        assert not any(a["id"] == aid for a in lst)


# -------- Logout --------
class TestLogout:
    def test_logout_clears_cookies(self):
        s = requests.Session()
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert r.status_code == 200
        r2 = s.post(f"{API}/auth/logout")
        assert r2.status_code == 200
        # subsequent /me should be 401 (cookies cleared)
        r3 = s.get(f"{API}/auth/me")
        assert r3.status_code == 401
