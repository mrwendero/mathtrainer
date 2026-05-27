from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated

from django.core.exceptions import ObjectDoesNotExist

from .serializers import (
    UserSerializer, RegisterSerializer,
    GradeSerializer, TopicSerializer, StudentProgressSerializer,
)
from .models import Grade, Topic, StudentProgress

from .fractions import (
    generate_addition_task, check_step_addition,
    generate_subtraction_task, check_step_subtraction,
    generate_multiplication_task, check_step_multiplication,
    generate_division_task, check_step_division,
    generate_mixed_task, check_step_mixed,
)
from .decimals import (
    generate_decimal_fraction_addition_subtraction, check_step_dec_frac_add_sub,
    generate_decimal_multiplication, check_step_decimal_multiplication,
    generate_decimal_division, check_step_decimal_division,
    generate_decimal_mixed, check_step_decimal_mixed,
)
from .percentages import (
    generate_percent_of_number, check_percent_of_number,
    generate_percent_relation, check_percent_relation,
    generate_percent_task, check_percent_task,
)
from .negatives import (
    generate_add_sub_neg, check_add_sub_neg,
    generate_mul_div_neg, check_mul_div_neg,
    generate_mixed_neg, check_mixed_neg,
)
from .equations import (
    generate_simple_equation, check_simple_equation,
    generate_double_bracket_equation, check_double_bracket_equation,
    generate_fraction_equation, check_fraction_equation,
)


def save_progress_if_final(user, task, step_index):
    """Если шаг последний (step_index == last_step) и тема указана, обновляем прогресс."""
    last_step = task.get('last_step')
    topic_id = task.get('topic_id')
    if step_index == last_step and topic_id:
        try:
            topic = Topic.objects.get(id=topic_id)
        except ObjectDoesNotExist:
            return
        progress, created = StudentProgress.objects.get_or_create(
            student=user,
            topic=topic,
            defaults={'score': 1, 'completed': False}
        )
        if not created:
            progress.score += 1
            if progress.score >= 5:
                progress.completed = True
            progress.save()

class StudentProgressListView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        progresses = StudentProgress.objects.filter(student=request.user).select_related('topic__grade')
        data = {}
        for p in progresses:
            grade_num = p.topic.grade.number
            if grade_num not in data:
                data[grade_num] = []
            data[grade_num].append({
                'topic_id': p.topic.id,
                'topic_name': p.topic.name,
                'score': p.score,
                'completed': p.completed,
            })
        return Response(data)
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class GradeListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Grade.objects.all().prefetch_related('topics')
    serializer_class = GradeSerializer


class GenerateAdditionTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_addition_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 2
        return Response(task)

class CheckAdditionStepView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step_index = request.data.get('step_index')
        user_input = request.data.get('input')
        second_input = request.data.get('second_input')
        if not task:
            return Response({'error': 'Отсутствуют данные задания'}, status=400)
        is_correct, hint = check_step_addition(
            task, step_index, user_input,
            second_input,
            request.data.get('first_frac'),
            request.data.get('second_frac')
        )
        if is_correct:
            save_progress_if_final(request.user, task, step_index)
        return Response({'correct': is_correct, 'hint': hint})


class GenerateSubtractionTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_subtraction_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 2
        return Response(task)

class CheckSubtractionStepView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step_index = request.data.get('step_index')
        user_input = request.data.get('input')
        second_input = request.data.get('second_input')
        first_frac = request.data.get('first_frac')
        second_frac = request.data.get('second_frac')
        if not task:
            return Response({'error': 'Отсутствуют данные задания'}, status=400)
        is_correct, hint = check_step_subtraction(
            task, step_index, user_input, second_input, first_frac, second_frac
        )
        if is_correct:
            save_progress_if_final(request.user, task, step_index)
        return Response({'correct': is_correct, 'hint': hint})


class GenerateMultiplicationTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_multiplication_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckMultiplicationStepView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step_index = request.data.get('step_index')
        user_input = request.data.get('input')
        if not task:
            return Response({'error': 'Отсутствуют данные задания'}, status=400)
        is_correct, hint = check_step_multiplication(task, step_index, user_input)
        if is_correct:
            save_progress_if_final(request.user, task, step_index)
        return Response({'correct': is_correct, 'hint': hint})


class GenerateDivisionTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_division_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckDivisionStepView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step_index = request.data.get('step_index')
        user_input = request.data.get('input')
        if not task:
            return Response({'error': 'Отсутствуют данные задания'}, status=400)
        is_correct, hint = check_step_division(task, step_index, user_input)
        if is_correct:
            save_progress_if_final(request.user, task, step_index)
        return Response({'correct': is_correct, 'hint': hint})


class GenerateMixedTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_mixed_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 3
        return Response(task)

class CheckMixedStepView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step_index = request.data.get('step_index')
        user_input = request.data.get('input')
        second_input = request.data.get('second_input')
        first_frac = request.data.get('first_frac')
        second_frac = request.data.get('second_frac')
        if not task:
            return Response({'error': 'Отсутствуют данные задания'}, status=400)
        is_correct, hint = check_step_mixed(
            task, step_index, user_input, second_input, first_frac, second_frac
        )
        if is_correct:
            save_progress_if_final(request.user, task, step_index)
        return Response({'correct': is_correct, 'hint': hint})


class GenerateDecFracAddSubView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_decimal_fraction_addition_subtraction()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckDecFracAddSubView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_step_dec_frac_add_sub(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateDecimalMultiplicationView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_decimal_multiplication()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckDecimalMultiplicationView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_step_decimal_multiplication(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateDecimalDivisionView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_decimal_division()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckDecimalDivisionView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_step_decimal_division(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateDecimalMixedView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_decimal_mixed()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckDecimalMixedView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_step_decimal_mixed(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GeneratePercentOfNumberView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_percent_of_number()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckPercentOfNumberView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_percent_of_number(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GeneratePercentRelationView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_percent_relation()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckPercentRelationView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_percent_relation(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GeneratePercentTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_percent_task()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 2
        return Response(task)

class CheckPercentTaskView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_percent_task(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateAddSubNegView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_add_sub_neg()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckAddSubNegView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_add_sub_neg(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateMulDivNegView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_mul_div_neg()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 1
        return Response(task)

class CheckMulDivNegView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_mul_div_neg(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateMixedNegView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        try:
            task = generate_mixed_neg()
        except Exception as e:
            import traceback
            traceback.print_exc()
            return Response({'error': str(e)}, status=500)
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 3
        return Response(task)

class CheckMixedNegView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_mixed_neg(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateSimpleEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_simple_equation()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 3
        return Response(task)

class CheckSimpleEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_simple_equation(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateDoubleBracketEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_double_bracket_equation()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 3
        return Response(task)

class CheckDoubleBracketEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_double_bracket_equation(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})


class GenerateFractionEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task = generate_fraction_equation()
        task['topic_id'] = request.query_params.get('topic_id')
        task['last_step'] = 3
        return Response(task)

class CheckFractionEquationView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        task = request.data.get('task')
        step = request.data.get('step_index')
        inp = request.data.get('input')
        ok, hint = check_fraction_equation(task, step, inp)
        if ok:
            save_progress_if_final(request.user, task, step)
        return Response({'correct': ok, 'hint': hint})
    

from django.contrib.auth import get_user_model
User = get_user_model()

class TeacherDashboardView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Только для учителей'}, status=403)

        students = User.objects.filter(role='student').order_by('group', 'username')
        grouped = {}
        for s in students:
            group = s.group or 'Без группы'
            if group not in grouped:
                grouped[group] = []
            progresses = StudentProgress.objects.filter(student=s).select_related('topic__grade')
            grouped[group].append({
                'username': s.username,
                'progress': [{
                    'topic_name': p.topic.name,
                    'grade': p.topic.grade.number,
                    'completed': p.completed,
                    'score': p.score,
                } for p in progresses]
            })
        return Response(grouped)