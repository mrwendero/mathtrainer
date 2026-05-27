import random
from fractions import Fraction
from decimal import Decimal, getcontext
from .fractions import generate_fraction, format_fraction

getcontext().prec = 10

def rand_int():
    return random.randint(2, 9)

def gen_signed_num():
    sign = random.choice(['+', '-'])
    num = rand_int()
    return sign, num

def is_finite_decimal(frac: Fraction) -> bool:
    """Проверяет, даёт ли дробь конечную десятичную запись."""
    d = frac.denominator
    while d % 2 == 0:
        d //= 2
    while d % 5 == 0:
        d //= 5
    return d == 1

def generate_add_sub_neg():
    a_sign, a_num = gen_signed_num()
    b_sign, b_num = gen_signed_num()
    a = int(f"{a_sign}{a_num}")
    b_val = int(f"{b_sign}{b_num}")
    op1 = random.choice(['+', '-'])
    op2 = random.choice(['+', '-'])
    expression = f"{a_sign}{a_num} {op1} ({op2}{b_num})"

    if op2 == '+':
        inner = b_val
    else:
        inner = -b_val
    result = a + inner if op1 == '+' else a - inner

    second_sign = '+' if (op1 == '+' and op2 == '+') or (op1 == '-' and op2 == '-') else '-'

    return {
        'expression': expression,
        'a': a, 'b_val': b_val, 'b_num': b_num,
        'op1': op1, 'op2': op2,
        'second_after': (second_sign, b_num),
        'result': result,
        'last_step': 1,
    }

def check_add_sub_neg(task, step, user_input):
    if step == 0:
        ans = user_input.strip()
        if ans not in ['+', '-']:
            return False, "Введите '+' или '-'."
        expected = task['second_after'][0]
        if ans != expected:
            op1, op2 = task['op1'], task['op2']
            hints = {
                ('-','-'): "Минус на минус даёт плюс.",
                ('+','-'): "Плюс на минус даёт минус.",
                ('-','+'): "Минус на плюс даёт минус.",
                ('+','+'): "Плюс на плюс даёт плюс."
            }
            return False, f"Неверный знак. {hints.get((op1,op2), '')}"
        return True, "Правильно! Скобки раскрыты."
    elif step == 1:
        try:
            val = int(user_input.strip())
        except ValueError:
            return False, "Введите целое число."
        if val != task['result']:
            a = task['a']
            sec = task['second_after']
            sign = sec[0]
            b = sec[1]
            if sign == '+':
                expected = a + b
            else:
                expected = a - b
            if val == expected:
                return False, "Вычислительная ошибка: проверьте сложение/вычитание."
            else:
                return False, f"Неверный результат. Перепроверьте результаты последнего действия."
        return True, "Ответ верный."
    return False

def generate_mul_div_neg():
    a_sign, a_num = gen_signed_num()
    b_sign, b_num = gen_signed_num()
    op = random.choice(['*', '/'])
    if op == '/':
        while a_num % b_num != 0:
            a_num = rand_int()
            b_num = rand_int()
    a_val = int(f"{a_sign}{a_num}")
    b_val = int(f"{b_sign}{b_num}")
    expression = f"{a_val} {op} ({b_val})"

    if op == '*':
        res = a_val * b_val
    else:
        res = a_val // b_val

    if (a_sign == '+' and b_sign == '+') or (a_sign == '-' and b_sign == '-'):
        result_sign = '+'
    else:
        result_sign = '-'

    return {
        'expression': expression,
        'a_val': a_val, 'b_val': b_val, 'op': op,
        'a_sign': a_sign, 'b_sign': b_sign,
        'result_sign': result_sign, 'result': res,
        'last_step': 1,
    }

def check_mul_div_neg(task, step, user_input):
    if step == 0:
        ans = user_input.strip()
        if ans not in ['+', '-']:
            return False, "Введите '+' или '-'."
        if ans != task['result_sign']:
            rule = "Одинаковые знаки дают плюс." if task['a_sign'] == task['b_sign'] else "Разные знаки дают минус."
            return False, f"Неверный знак. {rule}"
        return True, "Знак определён верно."
    elif step == 1:
        try:
            val = int(user_input.strip())
        except ValueError:
            return False, "Введите целое число (модуль результата)."
        expected_abs = abs(task['result'])
        if val != expected_abs:
            a = abs(task['a_val'])
            b = abs(task['b_val'])
            op = task['op']
            if op == '*':
                expected = a * b
            else:
                expected = a // b
            return False, f"Неверно. У вас ошибка в вычислении."
        return True, "Модуль результата верный."
    return False

def generate_mixed_neg():
    while True:
        frac = generate_fraction(max_val=5)
        outer_sign = random.choice(['+', '-'])
        outer_op = random.choice(['*', '/'])
        inner_sign1 = random.choice(['+', '-'])
        num1 = rand_int()
        inner_op = random.choice(['+', '-'])
        inner_sign2 = random.choice(['+', '-'])
        num2 = rand_int()
        val1 = int(f"{inner_sign1}{num1}")
        val2 = int(f"{inner_sign2}{num2}")
        inner_result = val1 + val2 if inner_op == '+' else val1 - val2
        if inner_result == 0:
            continue

        frac_val = Fraction(frac.numerator, frac.denominator)
        if outer_sign == '-':
            frac_val = -frac_val
        if outer_op == '*':
            final = frac_val * inner_result
        else:
            final = frac_val / inner_result

        if not is_finite_decimal(final):
            continue

        decimal_result = Decimal(final.numerator) / Decimal(final.denominator)
        decimal_result = decimal_result.normalize()
        final_str = str(decimal_result).replace('.', ',')

        second_sign = '+' if (inner_op == '+' and inner_sign2 == '+') or (inner_op == '-' and inner_sign2 == '-') else '-'
        final_sign = '+' if (outer_sign == '+' and inner_result >= 0) or (outer_sign == '-' and inner_result < 0) else '-'
        break

    return {
        'expression': f"{outer_sign}{format_fraction(frac)} {outer_op} ({inner_sign1}{num1} {inner_op} ({inner_sign2}{num2}))",
        'frac': format_fraction(frac),
        'outer_sign': outer_sign, 'outer_op': outer_op,
        'inner_sign1': inner_sign1, 'num1': num1,
        'inner_op': inner_op, 'inner_sign2': inner_sign2, 'num2': num2,
        'second_after': (second_sign, num2),
        'inner_result': inner_result,
        'final_sign': final_sign,
        'final_result': final_str,
        'last_step': 3,
    }

def check_mixed_neg(task, step, user_input):
    if step == 0:
        ans = user_input.strip()
        if ans not in ['+', '-']:
            return False, "Введите '+' или '-'."
        expected = task['second_after'][0]
        if ans != expected:
            inner_op, sign2 = task['inner_op'], task['inner_sign2']
            hints = {
                ('-','-'): "Минус на минус даёт плюс.",
                ('+','-'): "Плюс на минус даёт минус.",
                ('-','+'): "Минус на плюс даёт минус.",
                ('+','+'): "Плюс на плюс даёт плюс."
            }
            return False, f"Неверный знак. {hints.get((inner_op, sign2), '')}"
        return True, "Знак определён верно."
    elif step == 1:
        try:
            val = int(user_input.strip())
        except ValueError:
            return False, "Введите целое число (результат в скобках)."
        if val != task['inner_result']:
            return False, f"Неверно. Перепроверьте своё вычисление."
        return True, "Действие в скобках выполнено верно."
    elif step == 2:
        ans = user_input.strip()
        if ans not in ['+', '-']:
            return False, "Введите '+' или '-'."
        if ans != task['final_sign']:
            return False, "Неверный знак. Правило: одинаковые знаки дают плюс, разные — минус."
        return True, "Знак результата определён верно."
    elif step == 3:
        user_dec = user_input.strip().replace(',', '.')
        try:
            user_val = Decimal(user_dec)
        except:
            return False, "Введите десятичную дробь (например, 1,5 или -1,5)."
        expected = Decimal(task['final_result'].replace(',', '.'))
        if user_val != expected:
            return False, f"Неверно. У вас вычислительная ошибка."
        return True, "Ответ верный."
    return False