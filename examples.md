# Smart Task Analyzer - Example Inputs

Copy and paste these JSON snippets into the application to test different scenarios.

## 1. Standard Mix
A common mix of tasks with different priorities and deadlines.

```json
[
    {
        "title": "Complete Project Proposal",
        "due_date": "2025-12-05",
        "importance": 9,
        "estimated_hours": 5,
        "dependencies": []
    },
    {
        "title": "Email Team Update",
        "due_date": "2025-12-01",
        "importance": 6,
        "estimated_hours": 0.5,
        "dependencies": []
    },
    {
        "title": "Research Competitors",
        "due_date": "2025-12-15",
        "importance": 7,
        "estimated_hours": 4,
        "dependencies": []
    }
]
```

## 2. The "Fire Fighting" Mode (Overdue & Urgent)
Test how the algorithm handles overdue items.

```json
[
    {
        "title": "Fix Critical Bug #404",
        "due_date": "2023-01-01",
        "importance": 10,
        "estimated_hours": 2,
        "dependencies": []
    },
    {
        "title": "Submit Tax Documents",
        "due_date": "2023-05-15",
        "importance": 10,
        "estimated_hours": 3,
        "dependencies": []
    },
    {
        "title": "Plan Office Party",
        "due_date": "2025-12-25",
        "importance": 3,
        "estimated_hours": 1,
        "dependencies": []
    }
]
```

## 3. Quick Wins
Test the "Effort" bias. The algorithm should boost small tasks.

```json
[
    {
        "title": "Organize Desktop",
        "due_date": "2025-12-10",
        "importance": 4,
        "estimated_hours": 0.2,
        "dependencies": []
    },
    {
        "title": "Reply to Client Email",
        "due_date": "2025-12-10",
        "importance": 5,
        "estimated_hours": 0.1,
        "dependencies": []
    },
    {
        "title": "Write Annual Report",
        "due_date": "2025-12-10",
        "importance": 8,
        "estimated_hours": 20,
        "dependencies": []
    }
]
```
