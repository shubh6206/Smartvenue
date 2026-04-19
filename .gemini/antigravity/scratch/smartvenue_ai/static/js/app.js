const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const routeBanner = document.getElementById('route-banner');
const routeInfoText = document.getElementById('route-info-text');

// Add these global variables at the top of app.js
let currentSection = null;
const sectionCoords = {
    'north': {x: 300, y: 90},
    'south': {x: 300, y: 310},
    'east':  {x: 470, y: 200},
    'west':  {x: 130, y: 200}
};

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage('user-message', message);
    userInput.value = '';

    // --- CONTEXTUAL MEMORY INTERCEPT ---
    if (!currentSection) {
        const sec = message.toLowerCase();
        if (sec.includes('north') || sec.includes('south') || sec.includes('east') || sec.includes('west')) {
            // Save the section to memory
            currentSection = sec.includes('north') ? 'north' : 
                             sec.includes('south') ? 'south' : 
                             sec.includes('east') ? 'east' : 'west';
            
            // Move the red "You" dot to their actual seat
            const coords = sectionCoords[currentSection];
            const userDot = document.getElementById('user-location-dot');
            if (userDot) userDot.setAttribute('transform', `translate(${coords.x}, ${coords.y})`);
            
            appendMessage('ai-message', `Got it! I've pinned your location to the ${currentSection.toUpperCase()} section. What do you need help finding? (e.g., food, restroom, exit, or emergency)`);
        } else {
            appendMessage('ai-message', "I didn't quite catch that. Could you tell me if you are sitting in the North, South, East, or West section?");
        }
        return; // Stop here, wait for their actual question
    }

    const typingId = 'typing-' + Date.now();
    appendMessage('ai-message', '...', typingId);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Send the memorized location to the backend!
            body: JSON.stringify({ message: message, location: currentSection }) 
        });

        const data = await response.json();
        const typingElement = document.getElementById(typingId);
        if (typingElement) typingElement.remove();

        if (data.type === 'emergency') {
            document.querySelector('.glass-container').classList.add('emergency-mode');
            routeBanner.classList.remove('hidden');
            routeBanner.style.background = 'linear-gradient(90deg, rgba(239, 68, 68, 0.4), rgba(153, 27, 27, 0.4))';
            routeInfoText.innerText = `🚨 PROCEED TO FIRST AID: ${data.data.distance} (${data.data.time})`;
            highlightMapSection('medical');
        } 
        else if (data.type === 'route' || data.type === 'info') {
            document.querySelector('.glass-container').classList.remove('emergency-mode');
            routeBanner.style.background = '';
            routeBanner.classList.remove('hidden');
            if(data.data && data.data.distance) {
                 routeInfoText.innerText = `Active Route: ${data.data.distance} (${data.data.time})`;
            }
            highlightMapSection(data.message); 
        } 
        else {
            document.querySelector('.glass-container').classList.remove('emergency-mode');
            routeBanner.style.background = '';
            routeBanner.classList.add('hidden');
            highlightMapSection(''); 
        }

        appendMessage('ai-message', data.message);

    } catch (error) {
        console.error("Error connecting to backend:", error);
        const typingElement = document.getElementById(typingId);
        if (typingElement) typingElement.remove();
        appendMessage('ai-message', 'Connection lost. Please try again.');
    }
}

function appendMessage(className, text, id = null) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    
    // Convert newlines to <br> for the chat display
    msgDiv.innerHTML = text.replace(/\n/g, '<br>');
    if (id) msgDiv.id = id;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Dynamic Routing Algorithm
function highlightMapSection(message) {
    document.querySelectorAll('.nav-route').forEach(route => { 
        route.classList.remove('active'); 
        route.classList.remove('emergency-route'); 
    });
    document.querySelectorAll('[id^="poi-"]').forEach(poi => { 
        poi.classList.remove('poi-highlight'); 
        poi.classList.remove('poi-emergency'); 
    });

    if (!message || !currentSection) return;

    const text = message.toLowerCase();
    const start = sectionCoords[currentSection];
    
    // Helper function to draw dynamic concourse routes safely
    const drawRoute = (routeId, destX, destY) => {
        let d = '';

        // 1. Crossing South to North completely (e.g., South to Main Gate)
        if (currentSection === 'south' && destY < 150) {
            // Walk left to the West concourse, up, then right to destination
            d = `M ${start.x} ${start.y} L 130 ${start.y} L 130 90 L ${destX} 90 L ${destX} ${destY}`;
        }
        // 2. Crossing North to South completely
        else if (currentSection === 'north' && destY > 250) {
            d = `M ${start.x} ${start.y} L 130 ${start.y} L 130 310 L ${destX} 310 L ${destX} ${destY}`;
        }
        // 3. Crossing East to West completely
        else if (currentSection === 'east' && destX < 200) {
            d = `M ${start.x} ${start.y} L ${start.x} 90 L 130 90 L 130 ${destY} L ${destX} ${destY}`;
        }
        // 4. Crossing West to East completely
        else if (currentSection === 'west' && destX > 400) {
            d = `M ${start.x} ${start.y} L ${start.x} 90 L 470 90 L 470 ${destY} L ${destX} ${destY}`;
        }
        // 5. Standard cornering from North or South (e.g., North to Food)
        else if (currentSection === 'north' || currentSection === 'south') {
            // Move horizontally first to stay on the top/bottom concourse, then vertically
            d = `M ${start.x} ${start.y} L ${destX} ${start.y} L ${destX} ${destY}`;
        }
        // 6. Standard cornering from East or West
        else {
            // Move vertically first to stay on the side concourse, then horizontally
            d = `M ${start.x} ${start.y} L ${start.x} ${destY} L ${destX} ${destY}`;
        }

        const routeEl = document.getElementById(routeId);
        if (routeEl) {
            routeEl.setAttribute('d', d);
            routeEl.classList.add('active');
        }
    };

    if (text.includes('food') || text.includes('hot dog')) {
        drawRoute('route-food', 90, 200);
        const poi = document.getElementById('poi-food');
        if (poi) poi.classList.add('poi-highlight');
    } 
    else if (text.includes('restroom') || text.includes('toilet') || text.includes('line')) {
        drawRoute('route-restroom', 440, 85);
        const poi = document.getElementById('poi-restroom');
        if (poi) poi.classList.add('poi-highlight');
    } 
    else if (text.includes('gate') || text.includes('exit') || text.includes('entrance')) {
        drawRoute('route-exit', 300, 60);
        const poi = document.getElementById('poi-gate');
        if (poi) poi.classList.add('poi-highlight');
    }
    else if (text.includes('medical') || text.includes('emergency')) {
        drawRoute('route-medical', 440, 210);
        const route = document.getElementById('route-medical');
        if (route) route.classList.add('emergency-route'); 
        const poi = document.getElementById('poi-medical');
        if (poi) poi.classList.add('poi-emergency');
    }
}
