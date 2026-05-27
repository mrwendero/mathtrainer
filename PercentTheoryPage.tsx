import React from 'react';
import { Link } from 'react-router-dom';

const PercentTheoryPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Проценты</h1>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Что такое процент?</h2>
                <p className="text-gray-300">Процент – это сотая часть числа. Обозначается знаком «%». 1% = 1/100 = 0,01.</p>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">1. Нахождение процента от числа</h2>
                <p className="text-gray-300 mb-2">Чтобы найти <em className="text-blue-400">p%</em> от числа <em className="text-blue-400">A</em>:</p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Найдите 1% от A: разделите A на 100.</li>
                    <li>Умножьте полученный 1% на p.</li>
                </ol>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>Найдите 30% от 200.<br />
                        1% = 200 : 100 = 2<br />
                        30% = 2 · 30 = 60</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">2. Нахождение процентного отношения</h2>
                <p className="text-gray-300 mb-2">Чтобы найти, сколько процентов составляет число <em className="text-blue-400">a</em> от числа <em className="text-blue-400">b</em>:</p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Найдите 1% от b (разделите b на 100).</li>
                    <li>Разделите a на полученный 1%.</li>
                </ol>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>Сколько процентов составляет 60 от 200?<br />
                        1% от 200 = 2<br />
                        60 : 2 = 30 → 30%</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">3. Решение задач на проценты</h2>
                <p className="text-gray-300 mb-2">Многие финансовые задачи решаются через нахождение 1%.</p>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200">
                    <p className="font-semibold text-white mb-1">Пример:</p>
                    <p>Иван вложил 500 руб. и получил 20% прибыли. Какой капитал стал у Ивана?<br />
                        1% = 500 : 100 = 5 руб.<br />
                        Доход = 5 · 20 = 100 руб.<br />
                        Итоговый капитал = 500 + 100 = 600 руб.</p>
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

export default PercentTheoryPage;