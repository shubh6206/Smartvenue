// Operator Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    fetchAnalyticsData();
    // In a real app, this would poll periodically
    setInterval(fetchAnalyticsData, 3000);
});

async function fetchAnalyticsData() {
    try {
        const response = await fetch('/api/analytics');
        const data = await response.json();
        
        updateDashboard(data);
    } catch (error) {
        console.error("Error fetching analytics data:", error);
    }
}

function updateDashboard(data) {
    // Update active users
    document.getElementById('active-users-count').innerText = data.total_active_users.toLocaleString();

    // Render Alerts
    renderAlerts(data.active_alerts);

    // Render Chart
    renderChart(data.top_queries);

    // --- NEW: UPDATE SECURITY TAB ---
    // Filter out ONLY the critical alerts for the Security tab
    const securityLogsHtml = (data.recent_alerts || [])
        .filter(a => a.type === 'critical')
        .map(a => `
            <div class="card alert-critical" style="margin-bottom: 10px; border-left: 4px solid #ef4444; background: rgba(239,68,68,0.1);">
                <span class="time-stamp" style="font-weight: bold; color: #ef4444;">${a.time}</span>
                <p style="margin: 5px 0 0 0; color: white;">${a.msg}</p>
            </div>
        `).join('');

    // If there are critical logs, show them. Otherwise, show an "All Clear" message.
    document.getElementById('security-logs').innerHTML = securityLogsHtml || `
        <div class="card alert-info" style="border-left: 4px solid #10b981; background: rgba(16,185,129,0.1);">
            <p style="margin:0; color: #10b981;">✅ All clear. No active medical or security emergencies.</p>
        </div>
    `;
}

function renderAlerts(alerts) {
    const container = document.getElementById('alerts-container');
    container.innerHTML = ''; // Clear existing
    
    alerts.forEach(alert => {
        const div = document.createElement('div');
        div.className = `alert-item alert-${alert.severity}`;
        div.innerText = alert.message;
        container.appendChild(div);
    });
}

let chartInstance = null;

function renderChart(queries) {
    const ctx = document.getElementById('queriesChart').getContext('2d');
    
    // Process data for Chart.js
    const sections = Object.keys(queries);
    
    // Extract unique query categories across all sections
    const categories = new Set();
    sections.forEach(section => {
        Object.keys(queries[section]).forEach(cat => categories.add(cat));
    });

    // We'll focus on the top 3 core categories for a cleaner chart: hot_dogs, restrooms, others
    // For simplicity, let's just plot 'hot_dogs' and 'restrooms' as they are the most common
    
    const hotDogsData = sections.map(sec => queries[sec].hot_dogs || 0);
    const restroomsData = sections.map(sec => queries[sec].restrooms || 0);

    if (chartInstance) {
        chartInstance.destroy();
    }

    // Chart.js global defaults for dark theme
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sections,
            datasets: [
                {
                    label: 'Hot Dogs / Food',
                    data: hotDogsData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)', // Red
                    borderRadius: 6
                },
                {
                    label: 'Restrooms',
                    data: restroomsData,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)', // Blue
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function switchTab(tabName) {
    // 1. Hide all tab panes
    const allPanes = document.querySelectorAll('.tab-pane');
    allPanes.forEach(pane => {
        pane.classList.add('hidden');
    });

    // 2. Remove 'active' class from all sidebar menu items
    const allMenuItems = document.querySelectorAll('.menu-item');
    allMenuItems.forEach(item => {
        item.classList.remove('active');
    });

    // 3. Show the targeted tab pane
    const targetPane = document.getElementById(`pane-${tabName}`);
    if (targetPane) {
        targetPane.classList.remove('hidden');
    }

    // 4. Highlight the clicked sidebar menu item
    const targetMenuItem = document.getElementById(`nav-${tabName}`);
    if (targetMenuItem) {
        targetMenuItem.classList.add('active');
    }
}
