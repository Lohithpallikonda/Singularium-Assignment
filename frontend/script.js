document.getElementById('analyzeBtn').addEventListener('click', analyzeTasks);
document.getElementById('suggestBtn').addEventListener('click', getSuggestions);

async function analyzeTasks() {
    const input = document.getElementById('taskInput').value;
    const resultsContainer = document.getElementById('resultsContainer');

    try {
        const tasks = JSON.parse(input);

        if (!Array.isArray(tasks)) {
            throw new Error("Input must be a list of tasks.");
        }

        resultsContainer.innerHTML = '<p class="placeholder">Analyzing...</p>';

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
        resultsContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}

async function getSuggestions() {
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.innerHTML = '<p class="placeholder">Fetching suggestions...</p>';

    try {
        const response = await fetch('http://127.0.0.1:8000/api/tasks/suggest/');
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        let html = `<h3>${data.suggestion}</h3>`;
        html += '<div class="suggestions-list">';

        if (data.tasks.length === 0) {
            html += '<p>No tasks found in database.</p>';
        } else {
            displayResults(data.tasks, data.suggestion);
            return;
        }

        resultsContainer.innerHTML = html;

    } catch (error) {
        console.error(error);
        resultsContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}

function displayResults(tasks, headerMessage = null) {
    const container = document.getElementById('resultsContainer');
    container.innerHTML = '';

    if (headerMessage) {
        const header = document.createElement('h3');
        header.textContent = headerMessage;
        container.appendChild(header);
    }

    const sortStrategy = document.getElementById('sortStrategy').value;

    if (sortStrategy === 'date') {
        tasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    } else if (sortStrategy === 'importance') {
        tasks.sort((a, b) => b.importance - a.importance);
    }

    tasks.forEach(task => {
        const card = document.createElement('div');

        let priorityClass = 'low';
        if (task.score >= 80) priorityClass = 'high';
        else if (task.score >= 40) priorityClass = 'medium';

        card.className = `task-card ${priorityClass}`;

        card.innerHTML = `
            <div class="task-header">
                <span class="task-title">${task.title}</span>
                <span class="task-score">Score: ${task.score}</span>
            </div>
            <div class="task-details">
                <span>📅 Due: ${task.due_date}</span>
                <span>⚡ Effort: ${task.estimated_hours}h</span>
                <span>★ Importance: ${task.importance}</span>
            </div>
        `;

        container.appendChild(card);
    });
}
