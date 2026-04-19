import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    if not os.path.exists("docs"):
        os.makedirs("docs")
        
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        # Capture Fan Map
        print("Capturing Fan Map...")
        await page.goto('http://localhost:8000/chat')
        await page.wait_for_timeout(2000) # Wait for animations/rendering
        await page.screenshot(path='docs/fan_map.png')
        
        # Capture Admin Dashboard
        print("Capturing Admin Dashboard...")
        await page.goto('http://localhost:8000/admin')
        await page.wait_for_timeout(2000)
        await page.screenshot(path='docs/admin_dashboard.png')
        
        # Capture Landing Page
        print("Capturing Landing Page...")
        await page.goto('http://localhost:8000/')
        await page.wait_for_timeout(2000)
        await page.screenshot(path='docs/landing_page.png')
        
        await browser.close()
        print("Screenshots captured successfully.")

if __name__ == '__main__':
    asyncio.run(main())
