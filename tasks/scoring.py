from datetime import date, datetime

def calculate_task_score(task_data):
    """
    Calculates a priority score for a task.
    """
    score = 0

    # 1. Urgency
    today = date.today()
    
    due_date = task_data.get('due_date')
    if isinstance(due_date, str):
        try:
            due_date = datetime.strptime(due_date, '%Y-%m-%d').date()
        except ValueError:
            return 0 
            
    if not due_date:
        return 0

    days_until_due = (due_date - today).days

    if days_until_due < 0:
        score += 100  # Overdue
    elif days_until_due == 0:
        score += 75   # Due today
    elif days_until_due <= 3:
        score += 50   # Coming up soon
    elif days_until_due <= 7:
        score += 25   # This week

    # 2. Importance
    importance = task_data.get('importance', 5)
    score += (importance * 5) 

    # 3. Effort (Quick wins)
    estimated_hours = task_data.get('estimated_hours', 1)
    if estimated_hours < 2:
        score += 10 # Bonus for quick tasks
    elif estimated_hours > 8:
        score -= 5  # Penalty for large tasks

    # 4. Dependencies
    dependencies = task_data.get('dependencies', [])
    if dependencies:
        score -= (len(dependencies) * 2)

    return score
