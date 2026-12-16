import os
from playwright.sync_api import sync_playwright

with sync_playwright() as engine:
    browser = engine.chromium.launch(executable_path=os.getenv("CHROME"))
    for width in (1440, 390, 320):
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.set_default_timeout(3000)
        page.goto("http://127.0.0.1:" + os.getenv("PORT", "8187"))
        page.wait_for_selector('body[data-ready="true"]')
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.locator("article").count() == 9
        page.evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))")
        if width > 320 and os.getenv("CAPTURE"):
            page.screenshot(path=f"template/previews/preview-{width}.png", full_page=width > 600)
        page.click("#next")
        assert page.inner_text("h1") == "The Fold"
        page.click("#explore")
        page.wait_for_selector("dialog[open]")
        page.click("dialog .mark")
        page.reload()
        page.wait_for_selector('body[data-ready="true"]')
        page.wait_for_selector("dialog[open]")
        page.keyboard.press("Escape")
        page.click("#saved")
        assert page.locator("article").count() == 1
        page.click("article .mark")
        page.click("#reset")
        page.get_by_text("Interiors", exact=True).click()
        assert page.locator("article").count() == 3
        page.fill("input", "Oslo")
        page.click("#layout")
        assert page.locator(".list article").count() == 1
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.close()
        print(width, "passed")
    browser.close()
