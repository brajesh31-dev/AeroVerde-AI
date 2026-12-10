"""Check the actual public service, not a mocked data provider."""
import json
import os
import urllib.request
import urllib.error
import time

BASE = "https://aeroverde-ai.onrender.com"
PAGES = "https://brajesh31-dev.github.io/AeroVerde-AI/"
COMMIT = os.environ["EXPECTED_COMMIT"]

def fetch(url, payload=None):
    data = None if payload is None else json.dumps(payload).encode()
    headers = {"User-Agent": "AeroVerde-release-smoke/1.0", "Accept": "application/json, text/html, */*"}
    if data is not None:
        headers["Content-Type"] = "application/json"
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers), timeout=90) as response:
        assert response.status == 200, (url, response.status)
        return response.read(), response.headers

def read(path, payload=None):
    return json.loads(fetch(BASE + path, payload)[0])

for attempt in range(18):
    try:
        health, headers = fetch(BASE + "/api/health")
        assert json.loads(health)["status"] == "ok"
        assert headers.get("X-AeroVerde-Commit") == COMMIT, (headers.get("X-AeroVerde-Commit"), COMMIT)
        break
    except Exception as exc:
        print("Waiting for exact public deployment:", exc, flush=True)
        if attempt == 17:
            raise
        time.sleep(15)

assert b"AeroVerde AI" in fetch(BASE + "/")[0]
assert b"<urlset" in fetch(BASE + "/sitemap.xml")[0]
places = read("/api/geocode?q=Delhi")["results"]
assert any(x["name"].lower() == "delhi" for x in places)
air = read("/api/air?lat=28.65&lon=77.23")
assert air["staleMinutes"] is None, "No fresh upstream forecast"
assert len(air["hourly"]) > 0 and all(x["pm25"] >= 0 and x["pm10"] >= 0 for x in air["hourly"])
assert 0 <= air["current"]["value"] <= 500
profile = {
    "location": {"kind": "coords", "latitude": 28.65, "longitude": 77.23, "label": "Delhi, India"},
    "household": {"adults": 2, "children": 1, "elderly": 0, "hasSensitiveMembers": False},
    "commute": {"mode": "twoWheeler", "distanceKm": 10},
    "work": {"location": "office", "startHour": 9, "endHour": 18, "officeDaysPerWeek": 5},
    "exercise": {"timing": "morning", "minutesPerDay": 30},
    "hasPurifier": False, "cookingFuel": "lpg", "language": "en",
}
for language, consent in [("en", False), ("hi", True)]:
    plan, headers = fetch(BASE + "/api/plan", {"profile": {**profile, "language": language, "geminiConsent": consent}})
    plan = json.loads(plan)
    assert plan["source"] == "fallback" and plan["language"] == language, plan
    assert plan["summary"] and isinstance(plan["routine"], list)
    assert "no-store" in headers.get("Cache-Control", "")
assert b"AeroVerde AI" in fetch(PAGES)[0]
capture = json.loads(fetch(PAGES + "capture.json")[0])
assert capture["commit"] == COMMIT, capture
for image in ("desktop-en", "desktop-hi", "mobile-en", "mobile-hi"):
    raw, _ = fetch(PAGES + f"screenshots/{image}.png")
    assert raw.startswith(b"\x89PNG\r\n\x1a\n") and len(raw) > 10000
print("Verified exact Render commit, fresh Open-Meteo forecast, English/Hindi fallback, no-store, and exact Pages screenshot commit.")
