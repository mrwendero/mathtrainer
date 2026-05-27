import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FractionDisplay from '../components/FractionDisplay';
import { useAuth } from '../contexts/AuthContext';
import { Link, useParams } from 'react-router-dom';

interface TaskData {
    expression: string;
    inner_op: string;
    outer_op: string;
    a: { num: number; den: number };
    b: { num: number; den: number };
    c: { num: number; den: number };
    common_denom_inner: number;
    mult_a: number;
    mult_b: number;
    num_a: number;
    num_b: number;
    inner_num: number;
    inner_den: number;
    inner_result: string;
    inner_unsimplified: string;
    final_unsimplified: string;
    answer: string;
    user_first_frac?: { num: number; den: number };
    user_second_frac?: { num: number; den: number };
    user_inner_result?: { num: number; den: number };
}

const MixedPracticePage: React.FC = () => {
    const { user } = useAuth();
    const { topicId } = useParams<{ topicId: string }>();
    const [task, setTask] = useState<TaskData | null>(null);
    const [step, setStep] = useState(0);
    const [input1, setInput1] = useState('');
    const [input2, setInput2] = useState('');
    const [hint, setHint] = useState('');
    const [correct, setCorrect] = useState(false);
    const [completedSteps, setCompletedSteps] = useState<boolean[]>([false, false, false, false]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [tasksSolved, setTasksSolved] = useState(0);
    const [firstFrac, setFirstFrac] = useState<{ num: number; den: number } | null>(null);
    const [secondFrac, setSecondFrac] = useState<{ num: number; den: number } | null>(null);
    const [innerResult, setInnerResult] = useState<{ num: number; den: number } | null>(null);
    const [stepResults, setStepResults] = useState<string[]>([]);

    const fetchTask = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:8000/api/auth/tasks/mixed/generate/?topic_id=${topicId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
            });
            setTask(res.data);
            setStep(0);
            setCompletedSteps([false, false, false, false]);
            setHint('');
            setCorrect(false);
            setInput1('');
            setInput2('');
            setFirstFrac(null);
            setSecondFrac(null);
            setInnerResult(null);
            setStepResults([]);
        } catch (err) {
            setError('Не удалось загрузить задание');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchTask(); }, []);

    const parseFrac = (s: string): { num: number; den: number } | null => {
        const cleaned = s.replace(/\s+/g, '');
        if (cleaned.includes('/')) {
            const parts = cleaned.split('/');
            if (parts.length === 2) {
                const num = parseInt(parts[0], 10);
                const den = parseInt(parts[1], 10);
                if (!isNaN(num) && !isNaN(den) && den !== 0) return { num, den };
            }
        } else {
            const num = parseInt(cleaned, 10);
            if (!isNaN(num)) return { num, den: 1 };
        }
        return null;
    };

    const checkStep = async () => {
        if (!task) return;
        setLoading(true);
        try {
            const taskWithData = { ...task };
            if (step === 1) {
                if (!firstFrac || !secondFrac) {
                    setHint('Ошибка: данные первого шага потеряны.');
                    setLoading(false);
                    return;
                }
                taskWithData.user_first_frac = firstFrac;
                taskWithData.user_second_frac = secondFrac;
            }
            if (step === 2) {
                if (!innerResult) {
                    setHint('Ошибка: не сохранён результат скобок.');
                    setLoading(false);
                    return;
                }
                taskWithData.user_inner_result = innerResult;
            }

            const payload: any = { task: taskWithData, step_index: step, input: input1 };
            if (step === 0) payload.second_input = input2;

            const res = await axios.post('http://localhost:8000/api/auth/tasks/mixed/check-step/', payload, {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
            });
            const { correct: isCorrect, hint: message } = res.data;
            setCorrect(isCorrect);
            setHint(message);

            if (isCorrect) {
                if (step === 0) {
                    const f1 = parseFrac(input1);
                    const f2 = parseFrac(input2);
                    if (!f1 || !f2) {
                        setHint('Не удалось распарсить дроби.');
                        setLoading(false);
                        return;
                    }
                    setFirstFrac(f1);
                    setSecondFrac(f2);
                    setStepResults([`${input1} ${task.inner_op} ${input2}`]);
                } else if (step === 1) {
                    const resFrac = parseFrac(input1);
                    if (resFrac) setInnerResult(resFrac);
                    setStepResults(prev => [...prev, input1]);
                } else if (step === 2) {
                    setStepResults(prev => [...prev, input1]);
                } else if (step === 3) {
                    setStepResults(prev => [...prev, input1]);
                }

                const newCompleted = [...completedSteps];
                newCompleted[step] = true;
                setCompletedSteps(newCompleted);

                if (step < 3) {
                    setStep(step + 1);
                    setInput1('');
                    setInput2('');
                    setCorrect(false);
                    setHint('');
                } else {
                    setTasksSolved(prev => prev + 1);
                }
            }
        } catch (err) {
            setHint('Ошибка при проверке');
        } finally {
            setLoading(false);
        }
    };

    const buildFullExpression = () => {
        if (!task) return '';
        const { a, b, c, inner_op, outer_op } = task;
        const original = `(${a.num}/${a.den} ${inner_op} ${b.num}/${b.den}) ${outer_op} ${c.num}/${c.den}`;
        let expr = original;
        if (stepResults.length === 0) return expr;
        expr += ` = (${stepResults[0]}) ${outer_op} ${c.num}/${c.den}`;
        if (stepResults.length === 1) return expr;
        expr += ` = ${stepResults[1]} ${outer_op} ${c.num}/${c.den}`;
        if (stepResults.length === 2) return expr;
        expr += ` = ${stepResults[2]}`;
        if (stepResults.length === 3) return expr;
        if (stepResults[3] !== stepResults[2]) expr += ` = ${stepResults[3]}`;
        return expr;
    };

    const renderStepContent = () => {
        if (!task) return null;
        if (step === 0) {
            return (
                <div>
                    <p className="mb-4 text-lg font-medium text-gray-200">Этап 1.Приведите дроби в скобках к общему знаменателю:</p>
                    <div className="flex flex-wrap gap-4">
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-gray-400 mb-1">
                                Первая дробь <span className="text-blue-400">({task.a.num}/{task.a.den})</span>
                            </label>
                            <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="a/b" disabled={completedSteps[0]} />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-gray-400 mb-1">
                                Вторая дробь <span className="text-blue-400">({task.b.num}/{task.b.den})</span>
                            </label>
                            <input type="text" value={input2} onChange={(e) => setInput2(e.target.value)} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="a/b" disabled={completedSteps[0]} />
                        </div>
                    </div>
                </div>
            );
        } else if (step === 1) {
            return (
                <div>
                    <p className="mb-4 text-lg font-medium text-gray-200">
                        Этап 2.Выполните действие в скобках:{' '}
                        <span className="text-blue-400 font-semibold">{firstFrac?.num}/{firstFrac?.den} {task.inner_op} {secondFrac?.num}/{secondFrac?.den}</span>
                    </p>
                    <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)} className="w-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="a/b" disabled={completedSteps[1]} />
                </div>
            );
        } else if (step === 2) {
            const opText = task.outer_op === '*' ? 'умножьте' : 'разделите';
            const hintText = task.outer_op === '*'
                ? `${innerResult?.num}/${innerResult?.den} * ${task.c.num}/${task.c.den}`
                : `${innerResult?.num}/${innerResult?.den} : ${task.c.num}/${task.c.den}`;
            return (
                <div>
                    <p className="mb-4 text-lg font-medium text-gray-200">
                        Этап 3.{opText} результат скобок на дробь за скобками:<br />
                        <span className="text-blue-400">{hintText}</span>
                    </p>
                    <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)} className="w-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="a/b" disabled={completedSteps[2]} />
                </div>
            );
        } else {
            return (
                <div>
                    <p className="mb-4 text-lg font-medium text-gray-200">Этап 4.Сократите результат до несократимой дроби:</p>
                    <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)} className="w-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="a/b" disabled={completedSteps[3]} />
                </div>
            );
        }
    };

    if (loading && !task) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-5">
                <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Вернуться к темам
                </Link>
            </div>

            <h1 className="text-2xl font-bold text-white mb-5">Смешанные действия с дробями</h1>

            {error && (
                <div className="bg-red-900/30 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-5">{error}</div>
            )}

            {task && (
                <div className="bg-gray-800 rounded-xl shadow border border-gray-700 p-5">
                    <div className="bg-gray-900 rounded-lg p-4 mb-5">
                        <p className="text-xs text-gray-500 mb-1">Задание:</p>
                        <div className="text-xl font-mono text-gray-200">
                            <FractionDisplay expression={buildFullExpression()} />
                        </div>
                    </div>

                    <div className="mb-6">{renderStepContent()}</div>

                    {hint && (
                        <div className={`p-4 rounded-lg mb-6 flex items-start space-x-3 ${correct ? 'bg-green-900/30 border border-green-500/50' : 'bg-yellow-900/30 border border-yellow-500/50'
                            }`}>
                            {correct ? (
                                <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                            )}
                            <p className="text-gray-300">{hint}</p>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                        {!completedSteps[step] && (
                            <button onClick={checkStep} disabled={loading} className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm">
                                {loading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                        </svg>
                                        Проверка...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Проверить шаг
                                    </>
                                )}
                            </button>
                        )}
                        {step > 0 && !completedSteps[step - 1] && (
                            <button onClick={() => setStep(step - 1)} className="inline-flex items-center px-4 py-3 border border-gray-600 text-gray-300 font-medium rounded-lg hover:bg-gray-700 transition-colors">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Назад
                            </button>
                        )}
                        <button onClick={fetchTask} className="inline-flex items-center px-4 py-3 border border-gray-600 text-gray-300 font-medium rounded-lg hover:bg-gray-700 transition-colors">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Новое задание
                        </button>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-700">
                        <p className="text-sm text-gray-400">
                            Решено заданий: <span className="font-semibold text-blue-400">{tasksSolved}</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MixedPracticePage;