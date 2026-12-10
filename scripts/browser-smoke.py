"""Capture the actual rebranded UI in desktop/mobile and English/Hindi."""
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8080"
OUT = Path("browser-captures")
OUT.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    for label, width, height in [("desktop", 1440, 900), ("mobile", 390, 844)]:
        context = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(BASE, wait_until="networkidle")
        assert "AeroVerde AI" in page.title()
        page.get_by_role("heading", level=1).wait_for()
        assert "Brajesh Kumar" in page.locator("footer").inner_text()
        assert page.locator("html").evaluate("(el) => el.scrollWidth") <= width + 1
        consent = page.get_by_role("checkbox", name="Optional: allow Google Gemini", exact=False)
        assert not consent.is_checked()
        consent.check()
        assert consent.is_checked()
        consent.uncheck()
        page.screenshot(path=str(OUT / f"{label}-en.png"), full_page=True)
        page.get_by_role("button", name="भाषा बदलें: हिन्दी").click()
        assert page.locator("html").get_attribute("lang") == "hi"
        assert page.locator("html").evaluate("(el) => el.scrollWidth") <= width + 1
        assert not page.get_by_role("checkbox", name="वैकल्पिक: इस योजना के लिए Google Gemini", exact=False).is_checked()
        page.screenshot(path=str(OUT / f"{label}-hi.png"), full_page=True)
        assert not errors, errors
        context.close()
    browser.close()
print("Desktop/mobile bilingual application browser checks passed.")
