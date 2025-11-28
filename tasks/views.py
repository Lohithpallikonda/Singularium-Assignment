from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .scoring import calculate_task_score
from .models import Task

@csrf_exempt
def analyze_tasks(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            if not isinstance(data, list):
                return JsonResponse({'error': 'Expected a list of tasks'}, status=400)
            
            scored_tasks = []
            for task in data:
                score = calculate_task_score(task)
                task['score'] = score
                scored_tasks.append(task)
            
            scored_tasks.sort(key=lambda x: x['score'], reverse=True)
            
            return JsonResponse(scored_tasks, safe=False)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)
    return JsonResponse({'error': 'Only POST allowed'}, status=405)

def suggest_tasks(request):
    all_tasks = Task.objects.all()
    task_list = []
    for t in all_tasks:
        t_dict = {
            'title': t.title,
            'due_date': t.due_date,
            'importance': t.importance,
            'estimated_hours': t.estimated_hours,
            'dependencies': t.dependencies
        }
        score = calculate_task_score(t_dict)
        t_dict['score'] = score
        t_dict['id'] = t.id
        task_list.append(t_dict)
    
    task_list.sort(key=lambda x: x['score'], reverse=True)
    top_3 = task_list[:3]
    
    return JsonResponse({
        'suggestion': 'Here are your top 3 tasks to focus on today:',
        'tasks': top_3
    })
