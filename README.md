# Smart Task Analyzer

A simple Django app that helps prioritize tasks using a weighted scoring algorithm. It balances urgency, importance, and estimated effort to suggest what you should work on next.

## Features

-   **Smart Scoring:** Calculates a priority score based on due dates, importance level (1-10), and effort.
-   **Quick Wins:** Identifies short tasks that give you momentum.
-   **Visuals:** Clean, dark-mode UI with animations.

## Logic Overview

The scoring algorithm (`tasks/scoring.py`) works like this:

1.  **Urgency:** Big points for overdue tasks or things due this week.
2.  **Importance:** Multiplies the user-defined importance.
3.  **Effort:** Bonus for quick tasks (< 2 hours), slight penalty for massive ones (> 8 hours).
4.  **Dependencies:** Small penalty if a task is blocked by others.

## Getting Started

1.  **Install requirements:**
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run migrations:**
    ```bash
    python manage.py migrate
    ```

3.  **Run the server:**
    ```bash
    python manage.py runserver
    ```

4.  **Open the app:**
    Go to `frontend/index.html` in your browser.

## API

-   `POST /api/tasks/analyze/`: Send a JSON list of tasks, get them back sorted.
-   `GET /api/tasks/suggest/`: Returns the top 3 tasks from the DB.
