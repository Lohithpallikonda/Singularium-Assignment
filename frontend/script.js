document.getElementById('analyzeBtn').addEventListener('click', analyzeTasks);
document.getElementById('analyzeBtn').addEventListener('click', analyzeTasks);
document.getElementById('suggestBtn').addEventListener('click', getSuggestions);

async function analyzeTasks() {
    const input = document.getElementById('taskInput').value;
    const resultsContainer = document.getElementById('resultsContainer');
    const btn = document.getElementById('analyzeBtn');

    // Loading state
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="btn-text">Analyzing...</span>';
    btn.style.opacity = '0.8';

    try {
        const tasks = JSON.parse(input);

        if (!Array.isArray(tasks)) {
            throw new Error("Input must be a list of tasks.");
        }

        const response = await fetch('http://127.0.0.1:8000/api/tasks/analyze/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tasks)
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const sortedTasks = await response.json();
        displayResults(sortedTasks);

    } catch (error) {
        console.error(error);
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon" style="color: var(--danger)">⚠️</div>
                <p style="color: var(--danger)">${error.message}</p>
            </div>`;
    } finally {
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
    }
}

async function getSuggestions() {
    const resultsContainer = document.getElementById('resultsContainer');
    const btn = document.getElementById('suggestBtn');

    btn.textContent = 'Fetching...';

    try {
        const response = await fetch('http://127.0.0.1:8000/api/tasks/suggest/');
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        if (data.tasks.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <p>No tasks found in database.</p>
                </div>`;
        } else {
            displayResults(data.tasks, data.suggestion);
        }

    } catch (error) {
        console.error(error);
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon" style="color: var(--danger)">⚠️</div>
                <p style="color: var(--danger)">${error.message}</p>
            </div>`;
    } finally {
        btn.textContent = 'Quick Wins';
    }
}

function displayResults(tasks, headerMessage = null) {
    const container = document.getElementById('resultsContainer');
    container.innerHTML = '';

    if (headerMessage) {
        const header = document.createElement('h3');
        header.textContent = headerMessage;
        header.style.marginBottom = '1rem';
        header.style.color = 'var(--primary-accent)';
        container.appendChild(header);
    }

    const sortStrategy = document.getElementById('sortStrategy').value;

    if (sortStrategy === 'date') {
        tasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    } else if (sortStrategy === 'importance') {
        tasks.sort((a, b) => b.importance - a.importance);
    }

    tasks.forEach((task, index) => {
        const card = document.createElement('div');

        let priorityClass = 'low';
        let scoreColor = 'var(--success)';

        if (task.score >= 80) {
            priorityClass = 'high';
            scoreColor = 'var(--danger)';
        } else if (task.score >= 40) {
            priorityClass = 'medium';
            scoreColor = 'var(--warning)';
        }

        card.className = `task-card ${priorityClass}`;
        card.style.animationDelay = `${index * 0.1}s`; // Staggered animation

        card.innerHTML = `
            <div class="task-header">
                <span class="task-title">${task.title}</span>
                <span class="score-badge" style="color: ${scoreColor}">Score: ${task.score}</span>
            </div>
            <div class="task-meta">
                <div class="meta-item">
                    <span>📅</span> ${task.due_date}
                </div>
                <div class="meta-item">
                    <span>⚡</span> ${task.estimated_hours}h
                </div>
                <div class="meta-item">
                    <span>★</span> ${task.importance}/10
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}
