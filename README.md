# 👋 Hello! Welcome to my Recruitment Task

Thank you for taking the time to review my code. This repository contains an automated Cypress test for the contact form at `automationintesting.online`.

My main goal was to keep the code clean, stable, and easy to read. 

## 🚀 How to run it

It's super simple. Just open your terminal and follow these 3 steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run in Interactive Mode (to watch it work):**
   ```bash
   npx cypress open
   ```
3. **Or run in Headless Mode (console only):**
   ```bash
   npx cypress run
   ```

## 💡 What's inside?

I kept the project straightforward, but I made sure to include a few good industry practices:

* **Dynamic Data (`Faker.js`):** The test generates fresh, random user data on every run to prevent database conflicts.
* **Page Object Model:** A clean separation of UI selectors and test logic.
* **API Validation:** I used `cy.intercept` to ensure the server actually receives the data and returns the expected `200 Created` status.
* **TypeScript:** For safe typing and better code quality.

## 📫 Thank you!

I really enjoyed working on this task. If you have any questions about my code or the approach I took, I would be more than happy to discuss them during an interview.

Have a great day!