import React from 'react';
import { Link } from 'react-router-dom';

const EquationTheoryPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Линейные уравнения</h1>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Алгоритм решения</h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                    <li><strong className="text-white">Раскрыть скобки</strong> – умножить множитель перед скобкой на каждое слагаемое внутри, сохраняя знаки.</li>
                    <li><strong className="text-white">Перенести слагаемые</strong> – все члены с <em className="text-blue-400">x</em> на одну сторону уравнения, числа на другую, меняя знаки при переносе.</li>
                    <li><strong className="text-white">Привести подобные</strong> – сложить коэффициенты при <em className="text-blue-400">x</em> и числа отдельно.</li>
                    <li><strong className="text-white">Найти корень</strong> – разделить свободный член на коэффициент при <em className="text-blue-400">x</em>.</li>
                </ol>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">Пример</h2>
                <div className="bg-gray-900 p-4 rounded-lg font-mono text-gray-200">
                    <p>5(x – 2) = 10</p>
                    <p>5x – 10 = 10</p>
                    <p>5x = 10 + 10</p>
                    <p>5x = 20</p>
                    <p>x = 20 : 5</p>
                    <p className="text-blue-400">x = 4</p>
                </div>
            </section>

            <div className="mt-8">
                <Link
                    to="/dashboard"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
                >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Вернуться к выбору тем
                </Link>
            </div>
        </div>
    );
};

export default EquationTheoryPage;