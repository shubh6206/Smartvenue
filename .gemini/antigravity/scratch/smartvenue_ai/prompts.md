# Google Antigravity Prompt Log

This document tracks the high-level prompts used to generate the core logic and design of SmartVenue AI.

## 1. AI Decision Engine Logic (`logic.py`)
**Prompt:**
> "Generate a Python module named logic.py for a stadium assistant. It should contain a DecisionEngine class that processes natural language queries like 'Where is the shortest line for food?' or 'Find me a restroom'. Use simulated data from data.py (STADIUM_DATA) to compare wait times and return the optimal choice. Also, include a function that simulates a Google Maps Distance Matrix API call to estimate walk times between stadium sections, applying a 'crowd density penalty' to the calculation."

## 2. Premium Glassmorphism UI (`style.css`)
**Prompt:**
> "Create a CSS design system for a mobile-first stadium assistant. Use a dark background (#0b0e14) with vibrant accents like Electric Blue and Pulse Purple. Implement a 'Glassmorphism' aesthetic using backdrop-filter blur and semi-transparent borders. Include a pulse animation for a 'Live Telemetry' status indicator and smooth transitions for chat bubbles. The design must feel premium, modern, and high-contrast."

## 3. FastAPI & Jinja2 Integration (`main.py`)
**Prompt:**
> "Build a FastAPI entry point that serves a single-page Jinja2 template. Mount a /static folder for CSS/JS. Create a /api/chat POST endpoint that takes a message and returns a JSON response from the DecisionEngine in logic.py. Ensure the structure is lightweight and under 1MB for repository constraints."

## 4. Google Maps Integration (`index.html`)
**Prompt:**
> "Generate the HTML5 structure for the SmartVenue AI dashboard. Embed a Google Maps iframe showing a stadium macro-view as a fallback map. Ensure the UI includes a hidden 'Route Status' banner that can be toggled via JavaScript when the AI triggers a navigation action. Use semantic tags and ensure accessibility for screen readers."
