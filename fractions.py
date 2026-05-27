import random
from fractions import Fraction
import math

def generate_fraction(max_val=10):
    while True:
        num = random.randint(1, max_val)
        den = random.randint(2, max_val)
        frac = Fraction(num, den)
        if frac.denominator != 1:
            return frac

def format_fraction(frac):
    if frac.denominator == 1:
        return str(frac.numerator)
    return f"{frac.numerator}/{frac.denominator}"

def generate_addition_task():
    a = generate_fraction()
    b = generate_fraction()
    while a + b > 4:
        a = generate_fraction()
        b = generate_fraction()
    common_denom = a.denominator * b.denominator // math.gcd(a.denominator, b.denominator)
    first_mult = common_denom // a.denominator
    second_mult = common_denom // b.denominator
    first_num = a.numerator * first_mult
    second_num = b.numerator * second_mult
    sum_num = first_num + second_num
    sum_frac = Fraction(sum_num, common_denom)
    return {
        'expression': f"{format_fraction(a)} + {format_fraction(b)}",
        'a': {'num': a.numerator, 'den': a.denominator},
        'b': {'num': b.numerator, 'den': b.denominator},
        'common_denom': common_denom,
        'first_mult': first_mult,
        'second_mult': second_mult,
        'first_expected': format_fraction(Fraction(first_num, common_denom)),
        'second_expected': format_fraction(Fraction(second_num, common_denom)),
        'first_num': first_num,
        'second_num': second_num,
        'sum_expected': format_fraction(Fraction(sum_num, common_denom)),
        'answer': format_fraction(sum_frac),
        'last_step': 2         
    }

def parse_fraction(s):
    s = s.strip()
    if '/' in s:
        parts = s.split('/')
        if len(parts) == 2:
            try:
                num = int(parts[0])
                den = int(parts[1])
                return Fraction(num, den)
            except ValueError:
                return None
    else:
        try:
            return Fraction(int(s), 1)
        except ValueError:
            return None
    return None

def extract_denominator(s):
    s = s.strip()
    if '/' in s:
        parts = s.split('/')
        if len(parts) == 2:
            try:
                return int(parts[1])
            except ValueError:
                return None
    else:
        try:
            int(s)
            return 1
        except ValueError:
            return None
    return None

def extract_num_den(s):
    
    s = s.strip()
    if '/' in s:
        parts = s.split('/')
        if len(parts) == 2:
            try:
                num = int(parts[0])
                den = int(parts[1])
                return num, den
            except ValueError:
                return None, None
    else:
        try:
            num = int(s)
            return num, 1
        except ValueError:
            return None, None
    return None, None

def check_step_addition(task, step_index, user_input, second_input=None, f1_arg=None, f2_arg=None):
    user_frac = parse_fraction(user_input)
    if user_frac is None:
        return False, "Некорректный формат дроби. Введите в виде a/b или целое число."

    if step_index == 0:
        f2_input = parse_fraction(second_input) if second_input else None
        if f2_input is None:
            return False, "Оба поля должны быть заполнены корректно."
        orig_a = Fraction(task['a']['num'], task['a']['den'])
        orig_b = Fraction(task['b']['num'], task['b']['den'])

        if user_frac != orig_a:
            return False, f"Первая дробь не равна исходной {orig_a}. Проверьте, что вы правильно умножили числитель и знаменатель."
        if f2_input != orig_b:
            return False, f"Вторая дробь не равна исходной {orig_b}."

        den1 = extract_denominator(user_input)
        den2 = extract_denominator(second_input)
        if den1 is None or den2 is None:
            return False, "Не удалось определить знаменатели. Проверьте формат ввода."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми. У вас: {den1} и {den2}."

        if den1 % orig_a.denominator != 0 or den1 % orig_b.denominator != 0:
            return False, f"Знаменатель {den1} не делится на {orig_a.denominator} или {orig_b.denominator}. Выберите число, которое делится на оба знаменателя."

        return True, "Правильно! Обе дроби приведены к общему знаменателю."

    elif step_index == 1:
        f1 = task.get('user_first_frac')
        f2 = task.get('user_second_frac')
        if f1 is None or f2 is None:
            f1 = f1_arg
            f2 = f2_arg
        if not f1 or not f2:
            return False, "Отсутствуют данные о дробях с предыдущего шага."
        num1 = f1.get('num')
        den1 = f1.get('den')
        num2 = f2.get('num')
        den2 = f2.get('den')
        if None in (num1, den1, num2, den2):
            return False, "Некорректные данные дробей."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми. Сейчас: {den1} и {den2}."
        expected_num = num1 + num2
        expected_den = den1
        if user_frac.denominator != expected_den:
            return False, f"Знаменатель должен быть {expected_den}. Вы указали {user_frac.denominator}."
        if user_frac.numerator != expected_num:
            return False, f"Неправильно сложили числители. {num1} + {num2} = {expected_num}, а у вас {user_frac.numerator}."
        return True, "Сложение выполнено верно."

    elif step_index == 2:
        expected = parse_fraction(task['answer'])
        if user_frac != expected:
            sum_frac = parse_fraction(task['sum_expected'])
            if user_frac == sum_frac:
                return False, "Дробь не сокращена. Найдите НОД числителя и знаменателя и разделите."
            else:
                return False, "Неверный результат сокращения. Проверьте вычисления."
        else:
            return True, "Отлично! Ответ правильный."

    return False, "Неизвестный шаг."

def generate_subtraction_task():
    while True:
        a = generate_fraction()
        b = generate_fraction()
        if a > b and a + b <= 4:
            break
    common_denom = a.denominator * b.denominator // math.gcd(a.denominator, b.denominator)
    first_mult = common_denom // a.denominator
    second_mult = common_denom // b.denominator
    first_num = a.numerator * first_mult
    second_num = b.numerator * second_mult
    diff_num = first_num - second_num
    diff_frac = Fraction(diff_num, common_denom)
    return {
        'expression': f"{format_fraction(a)} - {format_fraction(b)}",
        'a': {'num': a.numerator, 'den': a.denominator},
        'b': {'num': b.numerator, 'den': b.denominator},
        'common_denom': common_denom,
        'first_mult': first_mult,
        'second_mult': second_mult,
        'first_expected': format_fraction(Fraction(first_num, common_denom)),
        'second_expected': format_fraction(Fraction(second_num, common_denom)),
        'first_num': first_num,
        'second_num': second_num,
        'diff_expected': format_fraction(Fraction(diff_num, common_denom)),
        'answer': format_fraction(diff_frac),
        'last_step': 2
    }

def check_step_subtraction(task, step_index, user_input, second_input=None, f1_arg=None, f2_arg=None):
    user_frac = parse_fraction(user_input)
    if user_frac is None:
        return False, "Некорректный формат дроби. Введите в виде a/b или целое число."

    if step_index == 0:
        f2 = parse_fraction(second_input) if second_input else None
        if f2 is None:
            return False, "Оба поля должны быть заполнены корректно."
        orig_a = Fraction(task['a']['num'], task['a']['den'])
        orig_b = Fraction(task['b']['num'], task['b']['den'])

        if user_frac != orig_a:
            return False, f"Первая дробь не равна исходной {orig_a}."
        if f2 != orig_b:
            return False, f"Вторая дробь не равна исходной {orig_b}."

        den1 = extract_denominator(user_input)
        den2 = extract_denominator(second_input)
        if den1 is None or den2 is None:
            return False, "Не удалось определить знаменатели."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми. У вас: {den1} и {den2}."
        if den1 % orig_a.denominator != 0 or den1 % orig_b.denominator != 0:
            return False, f"Знаменатель {den1} не является общим кратным."
        return True, "Правильно! Обе дроби приведены к общему знаменателю."

    elif step_index == 1:
        f1 = task.get('user_first_frac', f1_arg)
        f2 = task.get('user_second_frac', f2_arg)
        if not f1 or not f2:
            return False, "Отсутствуют данные о дробях с предыдущего шага."
        num1 = f1.get('num')
        den1 = f1.get('den')
        num2 = f2.get('num')
        den2 = f2.get('den')
        if None in (num1, den1, num2, den2):
            return False, "Некорректные данные дробей."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми: {den1} и {den2}."
        if num1 < num2:
            return False, "Уменьшаемое должно быть больше вычитаемого (результат должен быть положительным)."
        expected_num = num1 - num2
        expected_den = den1
        if user_frac.denominator != expected_den:
            return False, f"Знаменатель должен быть {expected_den}. Вы указали {user_frac.denominator}."
        if user_frac.numerator != expected_num:
            return False, f"Неправильно вычли числители. {num1} - {num2} = {expected_num}, а у вас {user_frac.numerator}."
        return True, "Вычитание выполнено верно."

    elif step_index == 2:
        expected = parse_fraction(task['answer'])
        if user_frac != expected:
            diff_frac = parse_fraction(task['diff_expected'])
            if user_frac == diff_frac:
                return False, "Дробь не сокращена."
            else:
                return False, "Неверный результат сокращения."
        else:
            return True, "Отлично! Ответ правильный."
    return False, "Неизвестный шаг."


def generate_multiplication_task():
    a = generate_fraction()
    b = generate_fraction()
    while a.numerator * b.numerator > 30 or a.denominator * b.denominator > 30:
        a = generate_fraction(max_val=6)
        b = generate_fraction(max_val=6)
    product_num = a.numerator * b.numerator
    product_den = a.denominator * b.denominator
    product_frac = Fraction(product_num, product_den)
    return {
        'expression': f"{format_fraction(a)} * {format_fraction(b)}",
        'a': {'num': a.numerator, 'den': a.denominator},
        'b': {'num': b.numerator, 'den': b.denominator},
        'product_num': product_num,
        'product_den': product_den,
        'product_expected': format_fraction(Fraction(product_num, product_den)),
        'answer': format_fraction(product_frac),
        'last_step': 1
    }

def check_step_multiplication(task, step_index, user_input, second_input=None):
    user_frac = parse_fraction(user_input)
    if user_frac is None:
        return False, "Некорректный формат дроби."

    if step_index == 0:
        expected = parse_fraction(task['product_expected'])
        if user_frac != expected:
            if user_frac.numerator == task['a']['num'] * task['b']['num'] and user_frac.denominator != task['a']['den'] * task['b']['den']:
                return False, "Неправильно перемножили знаменатели."
            elif user_frac.denominator == task['a']['den'] * task['b']['den'] and user_frac.numerator != task['a']['num'] * task['b']['num']:
                return False, "Неправильно перемножили числители."
            else:
                return False, "Ошибка при умножении. Перемножьте числители и знаменатели."
        return True, "Умножение выполнено верно."

    elif step_index == 1:
        expected = parse_fraction(task['answer'])
        if user_frac != expected:
            if user_frac == parse_fraction(task['product_expected']):
                return False, "Дробь не сокращена."
            else:
                return False, "Неверное сокращение."
        return True, "Отлично! Ответ правильный."

    return False, "Неизвестный шаг."


def generate_division_task():
    a = generate_fraction()
    b = generate_fraction()
    while a.numerator * b.denominator > 30 or a.denominator * b.numerator > 30:
        a = generate_fraction(max_val=6)
        b = generate_fraction(max_val=6)
    inverted_b = Fraction(b.denominator, b.numerator)
    product_num = a.numerator * b.denominator
    product_den = a.denominator * b.numerator
    result = a / b
    return {
        'expression': f"{format_fraction(a)} : {format_fraction(b)}",
        'a': {'num': a.numerator, 'den': a.denominator},
        'b': {'num': b.numerator, 'den': b.denominator},
        'inverted_b': {'num': b.denominator, 'den': b.numerator},
        'product_num': product_num,
        'product_den': product_den,
        'product_expected': format_fraction(Fraction(product_num, product_den)),
        'answer': format_fraction(result),
        'last_step': 1
    }

def check_step_division(task, step_index, user_input, second_input=None):
    user_frac = parse_fraction(user_input)
    if user_frac is None:
        return False, "Некорректный формат дроби. Введите в виде a/b или целое число."

    if step_index == 0:
        expected = parse_fraction(task['product_expected'])
        if user_frac != expected:
            if user_frac.numerator == task['a']['num'] * task['b']['den'] and user_frac.denominator != task['a']['den'] * task['b']['num']:
                return False, "Неправильно перемножили знаменатели."
            elif user_frac.denominator == task['a']['den'] * task['b']['num'] and user_frac.numerator != task['a']['num'] * task['b']['den']:
                return False, "Неправильно перемножили числители."
            else:
                return False, "Ошибка при делении. Переверните вторую дробь и перемножьте числители и знаменатели."
        return True, "Деление выполнено верно."

    elif step_index == 1:
        expected = parse_fraction(task['answer'])
        if user_frac != expected:
            if user_frac == parse_fraction(task['product_expected']):
                return False, "Дробь не сокращена. Найдите НОД числителя и знаменателя и разделите."
            else:
                return False, "Неверный результат сокращения. Проверьте вычисления."
        return True, "Отлично! Ответ правильный."

    return False, "Неизвестный шаг."


def generate_mixed_task():
    inner_op = random.choice(['+', '-'])
    outer_op = random.choice(['*', '/'])

    a = generate_fraction(max_val=6)
    b = generate_fraction(max_val=6)
    c = generate_fraction(max_val=6)

    if inner_op == '-':
        while a <= b:
            a = generate_fraction(max_val=6)
            b = generate_fraction(max_val=6)

    if inner_op == '+':
        inner_result = a + b
    else:
        inner_result = a - b

    common_denom_inner = a.denominator * b.denominator // math.gcd(a.denominator, b.denominator)
    mult_a = common_denom_inner // a.denominator
    mult_b = common_denom_inner // b.denominator
    num_a = a.numerator * mult_a
    num_b = b.numerator * mult_b

    if inner_op == '+':
        inner_num = num_a + num_b
    else:
        inner_num = num_a - num_b
    inner_frac_unsimplified = Fraction(inner_num, common_denom_inner)

    if outer_op == '*':
        final_unsimplified_num = inner_num * c.numerator
        final_unsimplified_den = common_denom_inner * c.denominator
        final_result = inner_result * c
    else:
        final_unsimplified_num = inner_num * c.denominator
        final_unsimplified_den = common_denom_inner * c.numerator
        final_result = inner_result / c

    final_unsimplified = Fraction(final_unsimplified_num, final_unsimplified_den)

    return {
        'expression': f"({format_fraction(a)} {inner_op} {format_fraction(b)}) {outer_op} {format_fraction(c)}",
        'inner_op': inner_op,
        'outer_op': outer_op,
        'a': {'num': a.numerator, 'den': a.denominator},
        'b': {'num': b.numerator, 'den': b.denominator},
        'c': {'num': c.numerator, 'den': c.denominator},
        'common_denom_inner': common_denom_inner,
        'mult_a': mult_a,
        'mult_b': mult_b,
        'num_a': num_a,
        'num_b': num_b,
        'inner_num': inner_num,
        'inner_den': common_denom_inner,
        'inner_result': format_fraction(inner_result),
        'inner_unsimplified': format_fraction(inner_frac_unsimplified),
        'final_unsimplified': format_fraction(final_unsimplified),
        'answer': format_fraction(final_result),
        'last_step': 3
    }

def check_step_mixed(task, step_index, user_input, second_input=None, first_frac=None, second_frac=None):
    user_frac = parse_fraction(user_input)
    if user_frac is None:
        return False, "Некорректный формат дроби. Введите в виде a/b или целое число."

    if step_index == 0:
        f2 = parse_fraction(second_input) if second_input else None
        if f2 is None:
            return False, "Оба поля должны быть заполнены корректно."
        orig_a = Fraction(task['a']['num'], task['a']['den'])
        orig_b = Fraction(task['b']['num'], task['b']['den'])

        if user_frac != orig_a:
            return False, f"Первая дробь не равна исходной {orig_a}."
        if f2 != orig_b:
            return False, f"Вторая дробь не равна исходной {orig_b}."

        den1 = extract_denominator(user_input)
        den2 = extract_denominator(second_input)
        if den1 is None or den2 is None:
            return False, "Не удалось определить знаменатели."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми. У вас: {den1} и {den2}."
        if den1 % orig_a.denominator != 0 or den1 % orig_b.denominator != 0:
            return False, f"Знаменатель {den1} не является общим кратным."
        return True, "Правильно! Обе дроби приведены к общему знаменателю."

    elif step_index == 1:
        f1_data = task.get('user_first_frac') or first_frac
        f2_data = task.get('user_second_frac') or second_frac
        if not f1_data or not f2_data:
            return False, "Отсутствуют данные о дробях с предыдущего шага."
        num1 = f1_data.get('num')
        den1 = f1_data.get('den')
        num2 = f2_data.get('num')
        den2 = f2_data.get('den')
        if None in (num1, den1, num2, den2):
            return False, "Некорректные данные дробей."
        if den1 != den2:
            return False, f"Знаменатели должны быть одинаковыми: {den1} и {den2}."

        op = task['inner_op']
        if op == '+':
            expected_num = num1 + num2
        else:
            if num1 < num2:
                return False, "Уменьшаемое должно быть больше вычитаемого."
            expected_num = num1 - num2
        expected_den = den1

        user_num, user_den = extract_num_den(user_input)
        if user_num is None or user_den is None:
            return False, "Не удалось определить числитель и знаменатель из ввода."
    
        if user_den != expected_den:
            return False, f"Знаменатель должен быть {expected_den}. Вы указали {user_den}."
        if user_num != expected_num:
            return False, f"Неправильно выполнили действие в скобках. Ожидалось {expected_num}/{expected_den}."
        return True, "Действие в скобках выполнено верно."

    elif step_index == 2:
        inner_frac_data = task.get('user_inner_result')
        if not inner_frac_data:
            inner_frac_data = {'num': task['inner_num'], 'den': task['inner_den']}
        num_inner = inner_frac_data.get('num', task['inner_num'])
        den_inner = inner_frac_data.get('den', task['inner_den'])
        c = task['c']
        op = task['outer_op']

        if op == '*':
            expected_num = num_inner * c['num']
            expected_den = den_inner * c['den']
        else:
            expected_num = num_inner * c['den']
            expected_den = den_inner * c['num']

        expected = Fraction(expected_num, expected_den)
        if user_frac != expected:
            if op == '*':
                hint = "Умножьте числитель на числитель, знаменатель на знаменатель."
            else:
                hint = "Переверните вторую дробь и выполните умножение."
            return False, f"Ошибка при выполнении внешней операции. {hint}"
        return True, "Внешняя операция выполнена верно."

    elif step_index == 3:
        expected = parse_fraction(task['answer'])
        if user_frac != expected:
            final_unsimplified = parse_fraction(task['final_unsimplified'])
            if user_frac == final_unsimplified:
                return False, "Дробь не сокращена. Найдите НОД и разделите."
            else:
                return False, "Неверный результат сокращения."
        return True, "Отлично! Ответ правильный."

    return False, "Неизвестный шаг."