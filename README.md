# PromptWars x Syntax Squad

My solo project for the PromptWars x Syntax Squad hackathon on Hack2skill, supported by Google for Developers.

## What this is

**The Agent Trio — AI Event Planner.** A web app that plans an event with three AI agents working as a team.

The user enters the event type, date, budget and number of guests. Then:

- **Mastermind** breaks the job into steps and assigns them: schedule, budget split and checklist.
- **Workhorse** completes each step: a timed day-of schedule, a prep timeline, a budget split in rupees and a grouped checklist.
- **Devil's Advocate** checks the draft for mistakes and risks, sends it back to be fixed, and only approves it after the fixes are in. Every plan shows the risks found and the fixes made.

The budget always adds up exactly to the amount entered, with 10% kept aside as contingency. If the budget per guest is under Rs 150, the plan says so plainly and rebalances money into food and venue. The plan can be copied as plain text or printed.

## How to run it

Open `index.html` in a browser. No build step, no install, no API keys.

Or see it live here: https://vajrangmiriyala-tech.github.io/promptwars-x-syntax-squad/

## Prompts

These are the prompts used to build this project during the build window on 9 December 2026.

1. "Build a web app called The Agent Trio, an AI Event Planner. The user enters event type, date, budget in rupees and number of guests. Three agents work as a team: Mastermind breaks the task into steps and assigns them, Workhorse completes each step, Devil's Advocate checks for mistakes and risks and sends work back to be fixed. Output a day schedule, a prep timeline, a budget split and a checklist."

2. "Make the budget split add up exactly to the entered budget, with 10 percent contingency inside the total. Show cost per guest. If budget per guest is under Rs 150, flag it plainly and rebalance money into food and venue."

3. "Show the agents working live in a step-by-step log. Devil's Advocate must find at least 2 real risks every time, show the fix for each one, and approve the plan only after the fixes. Add a copy plan button, a print button, working checklist checkboxes with a progress count, and 3 sample events: College Fest 200 guests Rs 50,000, Birthday 30 guests Rs 10,000, Workshop 40 guests Rs 20,000."

4. "Keep the design clean and simple, dark text on a light background, one accent colour, mobile friendly. No purple gradients, no pill buttons, no emoji icons, no fake testimonials."
