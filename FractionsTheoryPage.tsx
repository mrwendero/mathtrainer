import React from 'react';
import { Link } from 'react-router-dom';
import FractionDisplay from '../components/FractionDisplay';

const FractionsTheoryPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Действия с обыкновенными дробями</h1>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">1. Сложение дробей</h2>
                <p className="text-gray-300 mb-2">
                    Чтобы сложить две дроби с разными знаменателями, нужно:
                </p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Найти общий знаменатель (НОК или перемножение).</li>
                    <li>Домножить числитель и знаменатель каждой дроби так, чтобы знаменатели стали одинаковыми.</li>
                    <li>Сложить числители, оставив общий знаменатель.</li>
                    <li>При возможности сократить результат.</li>
                </ol>
                <div className="bg-gray-700/50 p-4 rounded-lg text-white">
                    <p className="font-medium mb-1">Пример:</p>
                    <FractionDisplay expression="1/2 + 1/3 = 3/6 + 2/6 = 5/6" />
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">2. Вычитание дробей</h2>
                <p className="text-gray-300 mb-2">Аналогично сложению:</p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Привести дроби к общему знаменателю.</li>
                    <li>Вычесть числители, оставив общий знаменатель.</li>
                    <li>Сократить результат.</li>
                </ol>
                <div className="bg-gray-700/50 p-4 rounded-lg text-white">
                    <p className="font-medium mb-1">Пример:</p>
                    <FractionDisplay expression="3/4 - 1/2 = 3/4 - 2/4 = 1/4" />
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">3. Умножение дробей</h2>
                <p className="text-gray-300 mb-2">Чтобы умножить две дроби, нужно:</p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Перемножить числители.</li>
                    <li>Перемножить знаменатели.</li>
                    <li>При необходимости сократить результат.</li>
                </ol>
                <div className="bg-gray-700/50 p-4 rounded-lg text-white">
                    <p className="font-medium mb-1">Пример:</p>
                    <FractionDisplay expression="2/3 * 3/5 = 6/15 = 2/5" />
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">4. Деление дробей</h2>
                <p className="text-gray-300 mb-2">Чтобы разделить одну дробь на другую, нужно:</p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Перевернуть вторую дробь (поменять местами числитель и знаменатель).</li>
                    <li>Умножить первую дробь на перевёрнутую вторую.</li>
                    <li>Сократить результат.</li>
                </ol>
                <div className="bg-gray-700/50 p-4 rounded-lg text-white">
                    <p className="font-medium mb-1">Пример:</p>
                    <FractionDisplay expression="2/3 : 4/5 = 2/3 * 5/4 = 10/12 = 5/6" />
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">5. Порядок действий со скобками</h2>
                <p className="text-gray-300 mb-2">
                    Если в выражении есть скобки, сначала выполняются действия внутри скобок, а затем — внешние операции.
                </p>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Привести дроби в скобках к общему знаменателю (если сложение/вычитание).</li>
                    <li>Выполнить действие в скобках.</li>
                    <li>Выполнить умножение или деление на дробь за скобками.</li>
                    <li>Сократить окончательный результат.</li>
                </ol>
                <div className="bg-gray-700/50 p-4 rounded-lg text-white">
                    <p className="font-medium mb-1">Пример:</p>
                    <FractionDisplay expression="(1/2 + 1/3) * 2/5 = (3/6 + 2/6) * 2/5 = 5/6 * 2/5 = 10/30 = 1/3" />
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

export default FractionsTheoryPage;