import random
from fractions import Fraction
from .fractions import format_fraction

def rand_int_nonzero(min_val=1, max_val=9):
    return random.randint(min_val, max_val)


def generate_simple_equation():
    b = rand_int_nonzero(2, 6)
    c = rand_int_nonzero(1, 8) * random.choice([1, -1])
    a = rand_int_nonzero(2, 5)
    x_sol = rand_int_nonzero(1, 5)
    d = a * (b * x_sol + c)

    left_coeff = a * b
    const_term = a * c
    left_expand = f"{left_coeff}x {'+' if const_term >= 0 else '-'} {abs(const_term)}"
    after_expand_full = f"{left_expand} = {d}"

    if const_term > 0:
        right_move_str = f"{d} - {const_term}"
        right_expr = f"{d} - {const_term}"
    elif const_term < 0:
        right_move_str = f"{d} + {-const_term}"
        right_expr = f"{d} + {-const_term}"
    else:
        right_move_str = f"{d}"
        right_expr = f"{d}"
    after_move = f"{left_coeff}x = {right_move_str}"

    new_right = d - const_term
    after_calc = f"{left_coeff}x = {new_right}"
    answer = f"x = {x_sol}"

    return {
        'original': f"{a}({b}x {'+' if c >= 0 else '-'} {abs(c)}) = {d}",
        'a': a, 'b': b, 'c': c, 'd': d,
        'x_sol': x_sol,
        'expand_left': left_expand,
        'after_expand_full': after_expand_full,
        'after_move': after_move,
        'after_calc': after_calc,
        'answer': answer,
        'const_term': const_term,
        'right_expr': right_expr,
        'new_right': new_right,
        'last_step': 3
    }

def check_simple_equation(task, step_index, user_input):
    inp = user_input.strip().replace(' ', '')
    if step_index == 0:
        expected = task['expand_left'].replace(' ', '')
        if inp != expected:
            return False, f"Ошибка при раскрытии. Проверьте умножение {task['a']} на {task['b']}x и на {task['c']}."
        return True, "Скобки раскрыты верно."
    elif step_index == 1:
        expected = task['after_move'].replace(' ', '')
        if inp != expected:
            const = task['const_term']
            return False, f"Ошибка при переносе. Число {abs(const)} должно быть перенесено с противоположным знаком."
        return True, "Перенос выполнен верно."
    elif step_index == 2:
        expected = task['after_calc'].replace(' ', '')
        if inp != expected:
            right_expr = task['right_expr']
            new_right = task['new_right']
            return False, f"Ошибка в вычислениях справа."
        return True, "Подсчёт верен."
    elif step_index == 3:
        expected = task['answer'].replace(' ', '')
        if inp != expected:
            return False, f"Неверный корень. x = {task['x_sol']}."
        return True, "Уравнение решено!"
    return False


def generate_double_bracket_equation():
    a = rand_int_nonzero(2, 4)
    b = rand_int_nonzero(2, 5)
    c = rand_int_nonzero(1, 6) * random.choice([1, -1])
    d = rand_int_nonzero(2, 4)
    e = rand_int_nonzero(2, 5)
    f = rand_int_nonzero(1, 6) * random.choice([1, -1])

    while True:
        x_sol = random.randint(1, 5)
        left_val = a * (b * x_sol + c)
        right_val = d * (e * x_sol + f)
        if left_val == right_val:
            break
        f = rand_int_nonzero(1, 6) * random.choice([1, -1])

    left_expand = f"{a*b}x {'+' if a*c >=0 else '-'} {abs(a*c)}"
    right_expand = f"{d*e}x {'+' if d*f >=0 else '-'} {abs(d*f)}"
    after_expand_full = f"{left_expand} = {right_expand}"

    left_move_terms = []
    if d*e >= 0:
        left_move_terms.append(f"{a*b}x - {d*e}x")
    else:
        left_move_terms.append(f"{a*b}x + {-d*e}x")

    if a*c >= 0:
        right_move = f"{d*f} - {a*c}"
    else:
        right_move = f"{d*f} + {-a*c}"
    after_move = f"{' + '.join(left_move_terms)} = {right_move}".replace('+ -', '- ').replace('- -', '+ ')

    coeff_x = a*b - d*e
    const_right = d*f - a*c
    after_calc = f"{coeff_x}x = {const_right}"
    answer = f"x = {x_sol}"

    return {
        'original': f"{a}({b}x {'+' if c>=0 else '-'} {abs(c)}) = {d}({e}x {'+' if f>=0 else '-'} {abs(f)})",
        'a': a, 'b': b, 'c': c, 'd': d, 'e': e, 'f': f,
        'x_sol': x_sol,
        'expand_left': left_expand,
        'expand_right': right_expand,
        'after_expand_full': after_expand_full,
        'after_move': after_move,
        'after_calc': after_calc,
        'answer': answer,
        'coeff_x': coeff_x,
        'const_right': const_right,
        'left_coeffs': (a*b, d*e),
        'right_consts': (d*f, a*c),
        'last_step': 3
    }

def check_double_bracket_equation(task, step_index, user_input):
    inp = user_input.strip().replace(' ', '')
    if step_index == 0:
        expected_full = task['after_expand_full'].replace(' ', '')
        if inp != expected_full:
            left_expected = task['expand_left'].replace(' ', '')
            right_expected = task['expand_right'].replace(' ', '')
            if '=' in inp:
                left_inp, right_inp = inp.split('=', 1)
            else:
                left_inp, right_inp = inp, ''
            left_ok = (left_inp == left_expected)
            right_ok = (right_inp == right_expected)
            if not left_ok and not right_ok:
                return False, "Ошибка при раскрытии скобок с обеих сторон. Проверьте умножение перед каждой скобкой."
            elif not left_ok:
                return False, f"Ошибка при раскрытии скобок слева."
            elif not right_ok:
                return False, f"Ошибка при раскрытии скобок справа."
        return True, "Скобки раскрыты."
    elif step_index == 1:
        try:
            left_str, right_str = inp.split('=')
        except ValueError:
            return False, "Неверный формат. Используйте знак '='."
        import re
        left_nums = re.findall(r'[+-]?\d+', left_str)
        right_nums = re.findall(r'[+-]?\d+', right_str)
        left_expected_nums = [str(task['left_coeffs'][0]), str(-task['left_coeffs'][1])]
        right_expected_nums = [str(task['right_consts'][0]), str(-task['right_consts'][1])]
        if sorted(left_nums, key=int) != sorted(left_expected_nums, key=int):
            return False, "Ошибка при переносе коэффициентов при x. Проверьте левую часть."
        if sorted(right_nums, key=int) != sorted(right_expected_nums, key=int):
            return False, "Ошибка при переносе чисел в правую часть."
        return True, "Перенос выполнен верно."
    elif step_index == 2:
        expected = task['after_calc'].replace(' ', '')
        if inp != expected:
            if '=' in inp:
                left_inp, right_inp = inp.split('=', 1)
            else:
                left_inp, right_inp = inp, ''
            left_exp = str(task['coeff_x']) + 'x'
            right_exp = str(task['const_right'])
            left_ok = (left_inp.replace(' ', '') == left_exp)
            right_ok = (right_inp.replace(' ', '') == right_exp)
            if not left_ok and not right_ok:
                return False, f"Ошибка в упрощении с обеих сторон."
            elif not left_ok:
                return False, f"Ошибка в левой части. "
            elif not right_ok:
                return False, f"Ошибка в правой части."
        return True, "Коэффициенты посчитаны верно."
    elif step_index == 3:
        expected = task['answer'].replace(' ', '')
        if inp != expected:
            return False, f"Неверный корень. "
        return True, "Уравнение решено!"
    return False


def generate_fraction_equation():
    while True:
        q = random.randint(2, 4)
        p = random.randint(1, q-1)
        b = q * random.randint(2, 4)
        c = q * random.randint(1, 4) * random.choice([1, -1])
        a_fraction = Fraction(p, q)
        x_sol = random.randint(1, 4)
        d = a_fraction * (b * x_sol + c)
        if d.denominator != 1:
            continue
        d = int(d)
        break

    left_coeff = int(a_fraction * b)
    const_term = int(a_fraction * c)
    left_expand = f"{left_coeff}x {'+' if const_term >= 0 else '-'} {abs(const_term)}"
    after_expand_full = f"{left_expand} = {d}"

    if const_term > 0:
        right_move_str = f"{d} - {const_term}"
        right_expr = f"{d} - {const_term}"
    elif const_term < 0:
        right_move_str = f"{d} + {-const_term}"
        right_expr = f"{d} + {-const_term}"
    else:
        right_move_str = f"{d}"
        right_expr = f"{d}"
    after_move = f"{left_coeff}x = {right_move_str}"

    new_right = d - const_term
    after_calc = f"{left_coeff}x = {new_right}"
    answer = f"x = {x_sol}"

    return {
        'original': f"{format_fraction(a_fraction)}({b}x {'+' if c>=0 else '-'} {abs(c)}) = {d}",
        'frac': format_fraction(a_fraction),
        'a': left_coeff,
        'const_term': const_term,
        'b': b, 'c': c, 'd': d,
        'x_sol': x_sol,
        'expand_left': left_expand,
        'after_expand_full': after_expand_full,
        'after_move': after_move,
        'after_calc': after_calc,
        'answer': answer,
        'right_expr': right_expr,
        'new_right': new_right,
        'last_step': 3
    }

def check_fraction_equation(task, step_index, user_input):
    inp = user_input.strip().replace(' ', '')
    if step_index == 0:
        expected_left = task['expand_left'].replace(' ', '')
        if inp != expected_left:
            return False, f"Ошибка при раскрытии скобок слева. Проверьте умножение дроби на каждое слагаемое."
        return True, "Скобки раскрыты верно."
    elif step_index == 1:
        try:
            left_str, right_str = inp.split('=')
        except ValueError:
            return False, "Неверный формат. Используйте знак '='."
        left_str = left_str.replace(' ', '')
        right_str = right_str.replace(' ', '')
        expected_left = f"{task['a']}x"
        if left_str != expected_left:
            return False, f"Ошибка в левой части."
        import re
        nums = re.findall(r'[+-]?\d+', right_str)
        expected_nums = [str(task['d']), str(-task['const_term'])]
        if sorted(nums, key=int) != sorted(expected_nums, key=int):
            return False, f"Ошибка при переносе. Проверьте знак числа {abs(task['const_term'])}."
        return True, "Перенос выполнен верно."
    elif step_index == 2:
        expected = task['after_calc'].replace(' ', '')
        if inp != expected:
            if '=' in inp:
                left_inp, right_inp = inp.split('=', 1)
            else:
                left_inp, right_inp = inp, ''
            left_exp = f"{task['a']}x"
            right_exp = str(task['new_right'])
            left_ok = (left_inp.replace(' ', '') == left_exp)
            right_ok = (right_inp.replace(' ', '') == right_exp)
            if not left_ok and not right_ok:
                return False, f"Ошибка в упрощении с обеих сторон."
            elif not left_ok:
                return False, f"Ошибка в левой части. Коэффициент при x должен быть другой"
            elif not right_ok:
                return False, f"Ошибка в правой части. "
        return True, "Подсчитано верно."
    elif step_index == 3:
        expected = task['answer'].replace(' ', '')
        if inp != expected:
            return False, f"Неверный корень."
        return True, "Уравнение решено!"
    return False