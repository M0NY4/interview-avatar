from playwright.sync_api import sync_playwright, expect

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 720})
        page = context.new_page()

        # 1. Landing Page
        print("Navigating to Landing Page...")
        page.goto("http://localhost:3000/")

        # Verify Landing Page Content
        expect(page.get_by_role("heading", name="Ace Your Next Interview")).to_be_visible()
        expect(page.get_by_role("link", name="Start Mock Interview")).to_be_visible()

        # Screenshot Landing Page
        page.screenshot(path="verification/1_landing.png")
        print("Screenshot 1_landing.png captured.")

        # 2. Register Page
        print("Navigating to Register Page...")
        page.get_by_role("link", name="Start Mock Interview").click(force=True)
        expect(page).to_have_url("http://localhost:3000/register")
        expect(page.get_by_role("heading", name="Candidate Registration")).to_be_visible()

        # Fill Form
        page.fill("input[name='name']", "John Doe")
        page.fill("input[name='email']", "john@example.com")
        page.select_option("select[name='role']", "Frontend Developer")
        page.fill("input[name='experience']", "5")

        # Screenshot Register Page
        page.screenshot(path="verification/2_register.png")
        print("Screenshot 2_register.png captured.")

        # 3. Interview Page
        print("Navigating to Interview Page...")
        page.click("button[type='submit']", force=True)

        # Verify Interview Page
        expect(page).to_have_url("http://localhost:3000/interview")
        # Wait for avatar canvas (it might take a moment)
        page.wait_for_selector("canvas")
        expect(page.get_by_text("Question 1 of 5")).to_be_visible()

        # Screenshot Interview Page (Initial)
        page.screenshot(path="verification/3_interview_q1.png")
        print("Screenshot 3_interview_q1.png captured.")

        # Focus and Type Answer
        # Using force=True to bypass potential overlays
        page.get_by_placeholder("Type your answer here...").click(force=True)
        page.get_by_placeholder("Type your answer here...").fill("I built a React app.")

        # Next Question
        page.click("button:text('Next')", force=True)
        expect(page.get_by_text("Question 2 of 5")).to_be_visible()

        # Screenshot Interview Page (Q2)
        page.screenshot(path="verification/4_interview_q2.png")
        print("Screenshot 4_interview_q2.png captured.")

        # Skip to end
        for i in range(3):
            page.click("button:text('Next')", force=True)

        expect(page.get_by_text("Question 5 of 5")).to_be_visible()
        page.click("button:text('Submit Interview')", force=True)

        # 4. Completed Page
        expect(page).to_have_url("http://localhost:3000/completed")
        expect(page.get_by_role("heading", name="Interview Completed!")).to_be_visible()

        # Screenshot Completed Page
        page.screenshot(path="verification/5_completed.png")
        print("Screenshot 5_completed.png captured.")

        browser.close()

if __name__ == "__main__":
    run_verification()
