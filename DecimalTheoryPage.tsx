import React from 'react';
import { Link } from 'react-router-dom';

const DecimalTheoryPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Десятичные дроби</h1>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Что такое десятичная дробь?</h2>
                <p className="text-gray-300 mb-2">
                    Десятичная дробь — это форма записи обыкновенной дроби со знаменателем 10, 100, 1000 и т.д.
                    Целая и дробная части разделяются <strong className="text-white">запятой</strong>.
                </p>
                <p className="text-gray-300 mb-2">
                    Например: <code className="bg-gray-700 text-blue-300 px-1 py-0.5 rounded">1/2 = 0,5</code> (читается «ноль целых пять десятых»), <code className="bg-gray-700 text-blue-300 px-1 py-0.5 rounded">3/4 = 0,75</code> («ноль целых семьдесят пять сотых»).
                </p>
                <div className="bg-blue-900/30 border border-blue-500/50 p-4 rounded-lg">
                    <p className="font-semibold text-blue-300">Разряды дробной части:</p>
                    <p className="text-gray-300">0,1 — десятые, 0,01 — сотые, 0,001 — тысячные и т.д.</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Как перевести обыкновенную дробь в десятичную?</h2>
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-medium text-white mb-2">Способ 1. Домножение до знаменателя 10, 100, 1000</h3>
                        <p className="text-gray-300 mb-2">
                            Если знаменатель дроби можно умножить так, чтобы получилось 10, 100, 1000 и т.д.,
                            то числитель и знаменатель умножаем на одно и то же число.
                        </p>
                        <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                            <p className="mb-1">1/2 = (1·5)/(2·5) = 5/10 = 0,5</p>
                            <p className="mb-1">3/4 = (3·25)/(4·25) = 75/100 = 0,75</p>
                            <p>7/20 = (7·5)/(20·5) = 35/100 = 0,35</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-medium text-white mb-2">Способ 2. Деление числителя на знаменатель</h3>
                        <p className="text-gray-300 mb-2">
                            Любую дробь можно превратить в десятичную, выполнив деление числителя на знаменатель уголком или на калькуляторе.
                        </p>
                        <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                            <p className="mb-1">3/8 = 3 : 8 = 0,375</p>
                            <p>5/6 ≈ 0,8333... (периодическая дробь)</p>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                            * При делении может получиться конечная или бесконечная периодическая дробь.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Сложение и вычитание десятичных дробей</h2>
                <p className="text-gray-300 mb-2">
                    Запишите числа в столбик так, чтобы запятая находилась под запятой. При необходимости добавьте нули в конце дробной части.
                </p>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="mb-2"><span className="font-semibold text-white">Пример 1:</span> 0,5 + 0,12 = ?</p>
                    <pre className="mb-2">
                        {`  0,50
+ 0,12
-------
  0,62`}
                    </pre>
                    <p className="mb-2"><span className="font-semibold text-white">Пример 2:</span> 0,75 - 0,3 = ?</p>
                    <pre>
                        {`  0,75
- 0,30
-------
  0,45`}
                    </pre>
                </div>
                <p className="mt-2 text-gray-300">
                    <strong className="text-white">Важно:</strong> при вычитании убедитесь, что уменьшаемое больше вычитаемого (результат положительный).
                </p>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
                <h2 className="text-2xl font-semibold text-white mb-3">Умножение десятичных дробей</h2>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Умножьте числа, не обращая внимания на запятые (как целые числа).</li>
                    <li>В результате отделите запятой столько цифр справа, сколько их после запятой в обоих множителях вместе.</li>
                </ol>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="mb-2"><span className="font-semibold text-white">Пример:</span> 0,5 · 0,12 = ?</p>
                    <p>5 · 12 = 60</p>
                    <p>В 0,5 — 1 знак после запятой, в 0,12 — 2 знака, всего 1+2=3.</p>
                    <p>Отсчитываем 3 цифры справа: 060 → 0,06</p>
                    <p className="font-bold mt-2">0,5 · 0,12 = 0,06</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">Деление десятичных дробей</h2>
                <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-300">
                    <li>Перенесите запятую в делимом и делителе вправо на столько знаков, сколько их после запятой в делителе, чтобы делитель стал целым числом.</li>
                    <li>Выполните деление как обычно (можно уголком).</li>
                </ol>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono mb-4">
                    <p className="mb-2"><span className="font-semibold text-white">Пример:</span> 0,5 : 0,25 = ?</p>
                    <p>Делитель 0,25 имеет 2 знака после запятой. Умножаем оба числа на 100:</p>
                    <p>0,5 · 100 = 50</p>
                    <p>0,25 · 100 = 25</p>
                    <p>Теперь делим: 50 : 25 = 2</p>
                    <p className="font-bold mt-2">0,5 : 0,25 = 2</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="mb-2"><span className="font-semibold text-white">Пример 2:</span> 0,6 : 0,3 = ?</p>
                    <p>В делителе 1 знак → умножаем на 10: 6 : 3 = 2</p>
                </div>
            </section>

            <section className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
                <h2 className="text-2xl font-semibold text-white mb-3">Порядок действий со скобками</h2>
                <p className="text-gray-300 mb-2">
                    Если выражение содержит несколько операций, сначала выполняются действия в скобках, затем умножение и деление (слева направо), и в конце сложение и вычитание.
                </p>
                <div className="bg-gray-900 p-4 rounded-lg text-gray-200 font-mono">
                    <p className="mb-2"><span className="font-semibold text-white">Пример:</span> (0,2 + 0,3) · 0,4 = ?</p>
                    <p>1) 0,2 + 0,3 = 0,5</p>
                    <p>2) 0,5 · 0,4 = 0,20 = 0,2</p>
                    <p className="font-bold">Ответ: 0,2</p>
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

export default DecimalTheoryPage;