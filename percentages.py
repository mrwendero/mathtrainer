import random

def generate_percent_of_number():
    N = random.randint(100, 1000) // 100 * 100
    p = random.randint(1, 99)
    one_percent = N // 100
    result = one_percent * p
    return {
        'expression': f"Найдите {p}% от {N}",
        'N': N,
        'p': p,
        'one_percent': one_percent,
        'result': result,
        'last_step': 1
    }

def check_percent_of_number(task, step, user_input):
    try:
        val = int(user_input.strip())
    except ValueError:
        return False, "Введите целое число."
    if step == 0:
        if val != task['one_percent']:
            return False, f"Неверно. Чтобы найти один процент разделите число на 100"
        return True, "1% найден верно."
    elif step == 1:
        if val != task['result']:
            return False, f"Неверно. Чтобы найти ответ умножьте найденный один процент на {task['p']}"
        return True, "Ответ верный."
    return False

def generate_percent_relation():
    b = random.randint(100, 500) // 100 * 100
    p = random.randint(1, 99)
    a = p * (b // 100)
    one_percent = b // 100
    return {
        'expression': f"Сколько процентов составляет {a} от {b}?",
        'a': a,
        'b': b,
        'one_percent': one_percent,
        'result': p,
        'last_step': 1
    }

def check_percent_relation(task, step, user_input):
    try:
        val = int(user_input.strip())
    except ValueError:
        return False, "Введите целое число."
    if step == 0:
        if val != task['one_percent']:
            return False, f"Неверно. Чтобы найти один процент разделите число от которого ищите долю на 100"
        return True, "1% найден верно."
    elif step == 1:
        if val != task['result']:
            return False, f"Неверно. Чтобы процентую долю разделите то число долю которого просят найти на 1%"
        return True, "Ответ верный."
    return False

NAMES = ['Иван вложил', 'Мария вложила', 'Алексей вложил', 'Ольга вложила', 'Дмитрий вложил', 'Елена вложила']
BUSINESSES = ['ООО "Техпром"', 'кофейня "Утро"', 'мастерская "Ремесло"', 'пекарня "Свежесть"']

def generate_percent_task():
    name = random.choice(NAMES)
    business = random.choice(BUSINESSES)
    S = random.randint(100, 2000) // 100 * 100
    p = random.randint(5, 50)
    income = S * p // 100
    total = S + income
    return {
        'expression': f"{name}  {S} руб. в акции {business} и получил {p}% прибыли. Какой теперь капитал у акционера?",
        'name': name,
        'business': business,
        'S': S,
        'p': p,
        'income': income,
        'total': total,
        'one_percent': S // 100,
        'last_step': 2
    }

def check_percent_task(task, step, user_input):
    try:
        val = int(user_input.strip())
    except ValueError:
        return False, "Введите целое число."
    if step == 0:
        if val != task['one_percent']:
            return False, f"Неверно. Чтобы найти один процент разделите изначальный капитал на 100"
        return True, "1% найден верно."
    elif step == 1:
        if val != task['income']:
            return False, f"Неверно. Чтобы найти доход состовляющий {task['p']} от изначальный суммы умножьте 1% на {task['p']}"
        return True, "Доход вычислен верно."
    elif step == 2:
        if val != task['total']:
            return False, f"Неверно. Чтобы найти итоговую сумму нужно сложить доход и изначальные вложения"
        return True, "Ответ верный."
    return False