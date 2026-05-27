import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { useAuth } from '../contexts/AuthContext';

interface TaskData {
    expression: string;
    second_after: [string, number];
    inner_result: number;
    final_sign: string;
    final_result: string;
    frac: string;
    outer_sign: string;
    outer_op: string;
    inner_sign1: string;
    num1: number;
    inner_op: string;
    inner_sign2: string;
    num2: number;
}

const NegativeMixedPage: React.FC = () => {
    const { user } = useAuth();
    const { topicId } = useParams<{ topicId: string }>();
    const [task, setTask] = useState<TaskData | null>(null);
    const [step, setStep] = useState(0);
    const [input, setInput] = useState('');
    const [hint, setHint] = useState('');
    const [correct, setCorrect] = useState(false);
    const [completedSteps, setCompletedSteps] = useState<boolean[]>([false, false, false, false]);
    const [loading, setLoading] = useState(false);
    const [stepResults, setStepResults] = useState<string[]>([]);
    const [tasksSolved, setTasksSolved] = useState(0);

    const fetchTask = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:8000/api/auth/tasks/neg-mixed/generate/?topic_id=${topicId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
            });
            setTask(res.data);
            setStep(0);
            setCompletedSteps([false, false, false, false]);
            setHint('');
            setCorrect(false);
            setInput('');
            setStepResults([]);
        } catch (err) {
            setHint('Ошибка загрузки задания');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchTask(); }, []);

    const checkStep = async () => {
        if (!task) return;
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:8000/api/auth/tasks/neg-mixed/check-step/', {
                task,
                step_index: step,
                input
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
            });
            const { correct: isCorrect, hint: message } = res.data;
            setCorrect(isCorrect);
            setHint(message);
            if (isCorrect) {
                const newCompleted = [...completedSteps];
                newCompleted[step] = true;
                setCompletedSteps(newCompleted);
                setStepResults(prev => [...prev, input]);
                if (step < 3) {
                    setStep(step + 1);
                    setInput('');
                } else {
                    setTasksSolved(prev => prev + 1);
                }
                setCorrect(false);
                setHint('');
            }
        } catch (err) {
            setHint('Ошибка проверки');
        } finally {
            setLoading(false);
        }
    };

    const buildLatex = () => {
        if (!task) return '';
        const { frac, outer_sign, outer_op, inner_sign1, num1, inner_op, inner_sign2, num2 } = task;
        const fracLatex = `\\frac{${frac.split('/')[0]}}{${frac.split('/')[1]}}`;
        const opLatex = outer_op === '*' ? '\\cdot' : ':';
        let latex = `${outer_sign}${fracLatex} ${opLatex} (${inner_sign1}${num1} ${inner_op} (${inner_sign2}${num2}))`;
        if (stepResults.length >= 1) {
            const secondSign = stepResults[0];
            const secondNum = secondSign === '+' ? num2 : -num2;
            const firstNum = inner_sign1 === '+' ? num1 : -num1;
            let bracketLatex = '';
            if (inner_op === '+') {
                bracketLatex = secondNum >= 0 ? `${firstNum} + ${secondNum}` : `${firstNum} - ${-secondNum}`;
            } else {
                bracketLatex = secondNum >= 0 ? `${firstNum} - ${secondNum}` : `${firstNum} + ${-secondNum}`;
            }
            latex += ` \\rightarrow (${bracketLatex})`;
        }
        if (stepResults.length >= 2) latex += ` = ${stepResults[1]}`;
        if (stepResults.length >= 3) latex += ` \\rightarrow \\text{знак ответа: } ${stepResults[2]}`;
        if (stepResults.length >= 4) latex += ` \\rightarrow ${stepResults[3]}`;
        return latex;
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

            <h1 className="text-2xl font-bold text-white mb-5">Смешанные действия с отрицательными числами</h1>

            {task && (
                <div className="bg-gray-800 rounded-xl shadow border border-gray-700 p-5">
                    <div className="bg-gray-900 rounded-lg p-4 mb-5">
                        <p className="text-xs text-gray-500 mb-1">Задание:</p>
                        <div className="text-xl font-mono text-gray-200">
                            <InlineMath math={buildLatex()} />
                        </div>
                    </div>

                    <div className="mb-6 space-y-4">
                        {step === 0 && (
                            <div>
                                <p className="mb-4 text-lg font-medium text-gray-200">Этап 1.Раскройте скобки. Введите знак второго числа в скобках (+ или -):</p>
                                <input type="text" value={input} onChange={e => setInput(e.target.value)} className="w-20 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg text-center" disabled={completedSteps[0]} />
                            </div>
                        )}
                        {step === 1 && (
                            <div>
                                <p className="mb-4 text-lg font-medium text-gray-200">Этап 2.Вычислите результат в скобках (целое число):</p>
                                <input type="text" value={input} onChange={e => setInput(e.target.value)} className="w-24 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg text-center" disabled={completedSteps[1]} />
                            </div>
                        )}
                        {step === 2 && (
                            <div>
                                <p className="mb-4 text-lg font-medium text-gray-200">Этап 3.Какой знак будет у итогового результата? (+ или -)</p>
                                <input type="text" value={input} onChange={e => setInput(e.target.value)} className="w-20 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg text-center" disabled={completedSteps[2]} />
                            </div>
                        )}
                        {step === 3 && (
                            <div>
                                <p className="mb-4 text-lg font-medium text-gray-200">Этап 4.Вычислите окончательный результат (десятичная дробь через запятую):</p>
                                <input type="text" value={input} onChange={e => setInput(e.target.value)} className="w-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-lg" placeholder="-1,5" disabled={completedSteps[3]} />
                            </div>
                        )}
                    </div>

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
                                        Проверить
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

export default NegativeMixedPage;