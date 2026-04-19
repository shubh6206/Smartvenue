# SmartVenue AI: Autonomous Event Concierge

## 1. Chosen Vertical
**Smart, Dynamic Assistant** - Tailored for Large-Scale Event & Venue Management.

## 2. Approach and Logic
SmartVenue AI aims to eliminate the friction of attending large sporting events by dynamically routing users away from stadium bottlenecks. 
* **Backend (FastAPI):** A lightweight, high-performance Python server acts as the decision engine. It parses user intent and queries simulated real-time stadium telemetry (wait times, crowd density).
* **Frontend (Vanilla JS/CSS/HTML):** A responsive, glassmorphism-styled dashboard. It utilizes a dynamic SVG mapping system that draws real-time GPS-style routes without relying on heavy external mapping libraries, keeping the application lightning fast and lightweight.

## 3. How the Solution Works
1.  **Contextual Query:** The user asks the AI Concierge a natural language question (e.g., "Where is the shortest restroom line?").
2.  **Decision Engine:** The `logic.py` module ranks available amenities based on simulated real-time wait times and crowd density, selecting the optimal destination.
3.  **Dynamic Routing:** The frontend parses the AI's response and dynamically animates an SVG path (`stroke-dashoffset`) from the user's current location to the optimal destination.

## 4. Assumptions Made
* The venue is equipped with crowd-density sensors (or uses ticket telemetry) to generate the real-time data simulated in `data.py`.
* The user's starting location is known (hardcoded to the South section for this MVP).

## 5. Google Services Integration
* **Google Maps Distance Matrix API (Simulated):** The core routing logic in `logic.py` incorporates a module (`estimate_walk_time_google`) designed to hook into the Google Maps API. It calculates baseline walk times and applies a dynamic "crowd penalty" multiplier to simulate real-time foot traffic data.
* **Google Antigravity:** Served as the primary AI coding assistant used to architect the FastAPI structure, generate the dynamic SVG map, and refine the Glassmorphism CSS.
