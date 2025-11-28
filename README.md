# Smart Task Analyzer

A smart to-do list application that prioritizes your tasks based on urgency, importance, and effort.

## Features

-   **Smart Scoring:** Automatically calculates priority based on due date, importance, and estimated effort.
-   **Task Analysis:** Submit a list of tasks and get them sorted by priority.
-   **Suggestions:** Get the top 3 tasks to focus on right now.
-   **Visual Indicators:** Color-coded priority levels (High, Medium, Low).

## How It Works

The "Smart Score" algorithm uses the following logic:

1.  **Urgency:**
    -   Overdue: +100
    -   Due Today: +75
    -   Due within 3 days: +50
    -   Due within 7 days: +25

2.  **Importance:**
    -   Score += (Importance * 5)

3.  **Effort:**
    -   < 2 hours: +10 (Quick Win)
    -   > 8 hours: -5 (Large Task)

4.  **Dependencies:**
    -   Small penalty for each dependency.

## Setup & Running

1.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run Migrations:**
    ```bash
    python manage.py migrate
    ```

3.  **Start the Server:**
    ```bash
    python manage.py runserver
    ```

4.  **Use the App:**
    -   Open `frontend/index.html` in your browser.
    -   Paste the JSON task list and click "Analyze".

## API Endpoints

-   `POST /api/tasks/analyze/`: Analyze and sort a list of tasks.
-   `GET /api/tasks/suggest/`: Get top 3 tasks from the database.
