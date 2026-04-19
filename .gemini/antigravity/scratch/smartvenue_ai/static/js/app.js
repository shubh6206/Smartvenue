const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const routeBanner = document.getElementById('route-banner');
const routeInfoText = document.getElementById('route-info-text');

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Add user message to UI
    appendMessage('user-message', message);
    userInput.value = '';

    // Simulate typing indicator
    const typingId = 'typing-' + Date.now();
    appendMessage('ai-message', '...', typingId);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        // Remove typing indicator
        const typingElement = document.getElementById(typingId);
        if (typingElement) typingElement.remove();

        // Handle Route UI updates based on logic.py response type
        if (data.type === 'route' || data.type === 'info') {
            routeBanner.classList.remove('hidden');
            if(data.data && data.data.distance) {
                 routeInfoText.innerText = `Active Route: ${data.data.distance} (${data.data.time})`;
            }
            // Add this line to trigger the map highlight!
            highlightMapSection(data.message); 
        } else {
            routeBanner.classList.add('hidden');
            highlightMapSection(''); // Clear highlights
        }

        // Add AI response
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

function highlightMapSection(message) {
    // 1. CLEAR ALL PREVIOUS ROUTES AND HIGHLIGHTS FIRST
    document.querySelectorAll('.nav-route').forEach(route => {
        route.classList.remove('active');
    });
    document.querySelectorAll('[id^="poi-"]').forEach(poi => {
        poi.classList.remove('poi-highlight');
    });

    if (!message) return;

    const text = message.toLowerCase();
    
    // 2. DRAW THE NEW ROUTE
    if (text.includes('food') || text.includes('hot dog')) {
        const route = document.getElementById('route-food');
        const poi = document.getElementById('poi-food');
        if (route) route.classList.add('active');
        if (poi) poi.classList.add('poi-highlight');
    } 
    else if (text.includes('restroom') || text.includes('toilet') || text.includes('line')) {
        // Added 'line' keyword since your backend says "The shortest line is at..."
        const route = document.getElementById('route-restroom');
        const poi = document.getElementById('poi-restroom');
        if (route) route.classList.add('active');
        if (poi) poi.classList.add('poi-highlight');
    } 
    else if (text.includes('gate') || text.includes('exit') || text.includes('entrance')) {
        const route = document.getElementById('route-exit');
        const poi = document.getElementById('poi-gate');
        if (route) route.classList.add('active');
        if (poi) poi.classList.add('poi-highlight');
    }
}
