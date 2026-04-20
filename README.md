# SmartVenue AI ⚡

**[Live Demo on Render](https://smartvenue-4b3v.onrender.com)**

SmartVenue AI is a next-generation stadium concierge platform designed to bridge the gap between the fan experience in the seat and the manager's oversight in the control room. Built for the Hackathon, this lightweight, high-performance web application delivers dynamic routing, live vendor metrics, and critical emergency dispatching without bloated mobile apps.

## 📸 Platform Previews

### The Operator Dashboard (B2B)
A high-tech entry management and logistics tracker for stadium operators. Features predictive gate throughput, live vendor capacities, and actionable scanner alerts.
![Admin Dashboard](docs/admin_dashboard.png)

### The Fan Concierge (B2C)
A context-aware AI assistant that guides fans to the shortest food lines, optimal restrooms, and triggers emergency protocols—all visualized on a dynamic stadium map.
![Fan Map](docs/fan_map.png)

### Unified Access
A premium, dark-mode landing page serving as the integrated hub for both consumer and operator experiences.
![Landing Page](docs/landing_page.png)

---

## 🚀 Key Features

### For the Fans:
*   **Context-Aware Chat**: Remembers exactly where you are sitting (North, South, East, West) to give tailored advice.
*   **Field-Aware Routing**: Smart pathfinding that ensures routes stay on pedestrian concourses and avoid restricted areas like the playing field.
*   **Emergency Protocol**: Instantly dispatch medical or security teams with a simple chat message.

### For the Operators:
*   **Live Telemetry**: Monitor the total active users, top queries by section, and overall stadium sentiment in real-time.
*   **Concessions & Inventory**: Track live vendor capacity (e.g., "Hot Dog Haven operating at 95% capacity") to prevent critical stockouts.
*   **Ticketing & Gate Flow**: Visualize scans per minute to identify and resolve gate congestion before crowd crushes occur.

---

## 🛠️ Technology Stack & Architecture

*   **Backend**: Python, FastAPI, Uvicorn (High-performance async server).
*   **Frontend**: HTML5, CSS3 (Vanilla + Custom Dark Theme), JavaScript (SPA architecture).
*   **Analytics Visualization**: Chart.js for real-time B2B telemetry graphs.

### 🧠 Google Services Integration (Hackathon Callout)

*   **AI Architecture**: We utilized **Google Antigravity** to architect and build this solution rapidly. Its advanced agentic coding capabilities were essential in designing the Single Page Application (SPA) dashboard, the field-aware routing algorithms, and the seamless integration between the Python backend and the frontend interface.
*   **Routing Logic**: We engineered a custom routing system that **simulates the Google Maps Distance Matrix API**. This allows the AI to calculate real-time walk times based on dynamic crowd density, traffic data, and precise stadium section coordinates, ensuring fans get the safest and fastest routes.

---

## 💻 Running Locally

To run the SmartVenue AI prototype on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/shubh6206/smartvenue-ai.git
    cd smartvenue-ai
    ```

2.  **Install the dependencies:**
    *(FastAPI and Uvicorn are required)*
    ```bash
    pip install -r requirements.txt
    ```

3.  **Start the server:**
    ```bash
    uvicorn main:app --reload
    ```

4.  **Explore the app:**
    *   **Landing Hub:** `(https://smartvenue-4b3v.onrender.com)`
    *   **Fan Concierge:** `http://localhost:8000/chat`
    *   **Operator Dashboard:** `http://localhost:8000/admin`
