import React from 'react';
import { Link } from 'react-router-dom';

const NegativeTheoryPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Отрицательные числа</h1>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Сложение и вычитание</h2>
                <p className="text-gray-300 mb-2">Правила:</p>
                <ul className="list-disc list-inside mb-3 space-y-1 text-gray-300">
                    <li>Чтобы сложить два отрицательных числа, складываем их модули и ставим знак минус.</li>
                    <li>Чтобы сложить числа с разными знаками, вычитаем из большего модуля меньший и ставим знак числа с большим модулем.</li>
                    <li>Вычитание: <em className="text-blue-400">a - b = a + (-b)</em>.</li>
                    <li>Раскрытие скобок: если перед скобкой стоит плюс, знаки внутри не меняются; если минус – знаки меняются на противоположные.</li>
                </ul>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>-2 - (-3) = -2 + 3 = 1</p>
                    <p>5 + (-2) = 5 - 2 = 3</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Умножение и деление</h2>
                <p className="text-gray-300 mb-2">Правила:</p>
                <ul className="list-disc list-inside mb-3 space-y-1 text-gray-300">
                    <li>Одинаковые знаки дают плюс: (+)·(+) = (+), (−)·(−) = (+).</li>
                    <li>Разные знаки дают минус: (+)·(−) = (−), (−)·(+) = (−).</li>
                    <li>Для деления правило знаков такое же.</li>
                </ul>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>-2 * (-3) = 6</p>
                    <p>4 : (-2) = -2</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">Смешанные действия</h2>
                <p className="text-gray-300 mb-2">
                    Порядок действий: сначала скобки, затем умножение/деление, потом сложение/вычитание. Правила знаков применяются последовательно.
                </p>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>-0,2 * (5 + (-2)) = -0,2 * 3 = -0,6</p>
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

export default NegativeTheoryPage;