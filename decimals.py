import random
from fractions import Fraction
from decimal import Decimal, getcontext
from .fractions import generate_fraction, parse_fraction, format_fraction

getcontext().prec = 10

def finite_denominator(max_val=12):
    """Возвращает знаменатель, содержащий только простые множители 2 и 5 (даёт конечную десятичную дробь)."""
    while True:
        den = 1
        for _ in range(random.randint(1, 4)):
            den *= random.choice([2, 2, 5])
        if den <= max_val:
            return den

def generate_finite_fraction(max_num=10):
    """Генерирует обыкновенную дробь, которая переводится в конечную десятичную."""
    den = finite_denominator()
    num = random.randint(1, min(max_num, den*2))
    f = Fraction(num, den)
    if f.denominator == 1 or f.numerator >= f.denominator:
        return generate_finite_fraction(max_num)
    return f

def decimal_to_fraction(decimal_str: str) -> Fraction:
    s = decimal_str.replace(',', '.')
    return Fraction(Decimal(s))

def fraction_to_decimal_str(frac: Fraction) -> str:
    d = Decimal(frac.numerator) / Decimal(frac.denominator)
    d = d.normalize()
    return str(d).replace('.', ',')

def generate_decimal(max_val=5, max_decimal_places=2):
    places = random.randint(1, max_decimal_places)
    value = round(random.uniform(0.1, max_val), places)
    return Decimal(str(value)).normalize()

def format_decimal(d: Decimal) -> str:
    return str(d).replace('.', ',')

def generate_decimal_fraction_addition_subtraction():
    """Выражение: обычная_дробь (+/-) десятичная_дробь. Результат конечный."""
    op = random.choice(['+', '-'])
    frac = generate_finite_fraction()
    dec = generate_decimal()
    f_val = Fraction(frac)
    d_val = Decimal(dec)
    if op == '-':
        while f_val <= d_val:
            frac = generate_finite_fraction()
            f_val = Fraction(frac)
            if f_val <= d_val:
                dec = generate_decimal()
                d_val = Decimal(dec)
    if op == '+':
        result = d_val + Decimal(f_val.numerator) / Decimal(f_val.denominator)
    else:
        result = Decimal(f_val.numerator) / Decimal(f_val.denominator) - d_val
    result = result.normalize()
    return {
        'expression': f"{format_fraction(frac)} {op} {format_decimal(dec)}",
        'frac': {'num': frac.numerator, 'den': frac.denominator},
        'dec': format_decimal(dec),
        'op': op,
        'frac_decimal': fraction_to_decimal_str(frac),
        'answer': format_decimal(result),
        'last_step': 1
    }

def check_step_dec_frac_add_sub(task, step_index, user_input):
    if step_index == 0:
        user_dec = user_input.strip().replace(',', '.')
        try:
            user_val = Decimal(user_dec)
        except:
            return False, "Введите десятичную дробь (через запятую)."
        expected = Decimal(task['frac_decimal'].replace(',', '.'))
        if user_val != expected:
            return False, "Неправильный перевод. Разделите числитель на знаменатель в столбик."
        return True, "Перевод верен."
    elif step_index == 1:
        user_dec = user_input.strip().replace(',', '.')
        try:
            user_val = Decimal(user_dec)
        except:
            return False, "Введите десятичную дробь."
        expected = Decimal(task['answer'].replace(',', '.'))
        if user_val != expected:
            return False, "Ошибка в вычислениях. Попробуйте пересчитать."
        return True, "Ответ правильный."
    return False

def generate_decimal_multiplication():
    a = generate_decimal(max_val=2)
    b = generate_decimal(max_val=2)
    result = a * b
    a_int = int(str(a).replace('.', ''))
    b_int = int(str(b).replace('.', ''))
    product_int = a_int * b_int
    return {
        'expression': f"{format_decimal(a)} * {format_decimal(b)}",
        'a': format_decimal(a),
        'b': format_decimal(b),
        'a_int': a_int,
        'b_int': b_int,
        'product_int': product_int,
        'result': format_decimal(result),
        'last_step': 1
    }

def check_step_decimal_multiplication(task, step_index, user_input):
    if step_index == 0:
        try:
            val = int(user_input.strip())
        except ValueError:
            return False, "Введите целое число."
        if val != task['product_int']:
            return False, "Неверно перемножены числа без запятых."
        return True, "Умножение без запятых выполнено."
    elif step_index == 1:
        user_dec = user_input.strip().replace(',', '.')
        try:
            user_val = Decimal(user_dec)
        except:
            return False, "Введите десятичную дробь."
        expected = Decimal(task['result'].replace(',', '.'))
        if user_val != expected:
            return False, "Неправильно поставлена запятая. Чтобы понять, сколько цифр после запятой будет в ответе, сложите их количества в обоих множителях."
        return True, "Отлично! Ответ правильный."
    return False

def generate_decimal_division():
    max_places = random.randint(1, 2)
    factor = 10 ** max_places

    b_int = random.randint(11, 99)
    while b_int % 10 == 0:
        b_int = random.randint(11, 99)

    places_r = random.randint(1, max_places)
    factor_r = 10 ** places_r

    r_int = random.randint(1, factor_r * 3)
    numerator = b_int * r_int
    attempts = 0
    while numerator % factor_r != 0 and attempts < 100:
        r_int += 1
        if r_int // factor_r > 3:
            r_int = random.randint(1, factor_r * 3)
        numerator = b_int * r_int
        attempts += 1

    a_int = numerator // factor_r

    if a_int > 999:
        b_int = random.randint(11, 50)
        numerator = b_int * r_int
        while numerator % factor_r != 0:
            r_int += 1
            numerator = b_int * r_int
        a_int = numerator // factor_r

    a = Decimal(a_int) / Decimal(factor)
    b = Decimal(b_int) / Decimal(factor)
    r = Decimal(r_int) / Decimal(factor_r)

    if b % 1 == 0:
        b += Decimal('0.1')
        b_int = int(b * factor)
        numerator = b_int * r_int
        while numerator % factor_r != 0:
            r_int += 1
            numerator = b_int * r_int
        a_int = numerator // factor_r
        a = Decimal(a_int) / Decimal(factor)

    r = a / b
    r = r.normalize()

    return {
        'expression': f"{format_decimal(a)} : {format_decimal(b)}",
        'a': format_decimal(a),
        'b': format_decimal(b),
        'factor': factor,
        'a_int': int(a_int),
        'b_int': int(b_int),
        'result': format_decimal(r),
        'last_step': 1
    }

def check_step_decimal_division(task, step_index, user_input):
    if step_index == 0:
        s = user_input.strip().replace(':', '/').replace(' ', '')
        parts = s.split('/')
        if len(parts) != 2:
            return False, "Введите два целых числа через / (например, 50/25)."
        try:
            u1 = int(parts[0])
            u2 = int(parts[1])
        except ValueError:
            return False, "Некорректные целые числа."
        if u1 != task['a_int'] or u2 != task['b_int']:
            return False, "Вы неправильно домножили. Домножьте оба числа на одно и то же."
        return True, "Домножение выполнено верно."
    elif step_index == 1:
        user_dec = user_input.strip().replace(',', '.')
        try:
            user_val = Decimal(user_dec)
        except:
            return False, "Введите десятичную дробь."
        expected = Decimal(task['result'].replace(',', '.'))
        if user_val != expected:
            return False, "Неверный результат деления. Пересчитайте в столбик."
        return True, "Отлично! Деление выполнено."
    return False

def generate_decimal_mixed():
    op1 = random.choice(['*', '/'])
    op2 = random.choice(['+', '-'])
    if op1 == '*':
        a = generate_decimal(max_val=2)
        b = generate_decimal(max_val=2)
        intermediate = a * b
    else:
        intermediate = generate_decimal(max_val=3)
        b = generate_decimal(max_val=2, max_decimal_places=1)
        while b == 0:
            b = generate_decimal(max_val=2)
        a = b * intermediate
        a = a.quantize(Decimal('0.01'))
    c = generate_decimal(max_val=3)
    if op2 == '+':
        result = intermediate + c
    else:
        result = intermediate - c
        while result <= 0:
            c = generate_decimal(max_val=2)
            result = intermediate - c
    result = result.normalize()
    return {
        'expression': f"{format_decimal(a)} {op1} {format_decimal(b)} {op2} {format_decimal(c)}",
        'a': format_decimal(a),
        'b': format_decimal(b),
        'c': format_decimal(c),
        'op1': op1,
        'op2': op2,
        'intermediate': format_decimal(intermediate),
        'answer': format_decimal(result),
        'last_step': 1
    }

def check_step_decimal_mixed(task, step_index, user_input):
    user_dec = user_input.strip().replace(',', '.')
    try:
        user_val = Decimal(user_dec)
    except:
        return False, "Введите десятичную дробь."
    if step_index == 0:
        expected = Decimal(task['intermediate'].replace(',', '.'))
        if user_val != expected:
            return False, "Неверный промежуточный результат."
        return True, "Промежуточный результат верный."
    elif step_index == 1:
        expected = Decimal(task['answer'].replace(',', '.'))
        if user_val != expected:
            return False, "Неверный окончательный результат."
        return True, "Отлично! Ответ правильный."
    return False