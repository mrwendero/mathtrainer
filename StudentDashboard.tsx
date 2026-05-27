import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Topic {
    id: number;
    name: string;
    order: number;
}

interface Grade {
    id: number;
    number: number;
    topics: Topic[];
}



const StudentDashboard: React.FC = () => {
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get('http://localhost:8000/api/auth/grades/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` },
            })
            .then((res) => {
                setGrades(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const getPracticePath = (topic: Topic) => {
        const name = topic.name.toLowerCase();
 
        if (name.includes('процент') && name.includes('теори'))
            return `/topics/${topic.id}/percent-theory`;
        if (name.includes('нахождение процента от числа'))
            return `/topics/${topic.id}/practice/percent-of-number`;
        if (name.includes('процентного отношения'))
            return `/topics/${topic.id}/practice/percent-relation`;
        if (name.includes('задач') && name.includes('процент'))
            return `/topics/${topic.id}/practice/percent-task`;

        if (name.includes('десяти') )
            return `/topics/${topic.id}/decimal-theory`;
        if (name.includes('десяти') && name.includes('сложение') && name.includes('вычитание'))
            return `/topics/${topic.id}/practice/decimal-add-sub`;
        if (name.includes('умножение десятичных'))
            return `/topics/${topic.id}/practice/decimal-multiplication`;
        if (name.includes('деление десятичных'))
            return `/topics/${topic.id}/practice/decimal-division`;
        if (name.includes('смешанные') && name.includes('десятичн'))
            return `/topics/${topic.id}/practice/decimal-mixed`;

        if (name.includes('отрицательные') && name.includes('теори'))
            return `/topics/${topic.id}/negative-theory`;
        if (name.includes('сложение и вычитание отрицательных'))
            return `/topics/${topic.id}/practice/negative-add-sub`;
        if (name.includes('умножение и деление отрицательных'))
            return `/topics/${topic.id}/practice/negative-mul-div`;
        if (name.includes('смешанные') && name.includes('отрицательными'))
            return `/topics/${topic.id}/practice/negative-mixed`;

        if (name.includes('линейные') && name.includes('теори'))
            return `/topics/${topic.id}/equation-theory`;
        if (name.includes('простые линейные'))
            return `/topics/${topic.id}/practice/equation-simple`;
        if (name.includes('с двумя скобками'))
            return `/topics/${topic.id}/practice/equation-double`;
        if (name.includes('с дробью') && name.includes('уравнен'))
            return `/topics/${topic.id}/practice/equation-fraction`;

        if (name.includes('теори') && name.includes('как считать дроби'))
            return `/topics/${topic.id}/theory`;
        if (name.includes('сложен'))
            return `/topics/${topic.id}/practice/addition`;
        if (name.includes('вычитан'))
            return `/topics/${topic.id}/practice/subtraction`;
        if (name.includes('умножен'))
            return `/topics/${topic.id}/practice/multiplication`;
        if (name.includes('делен'))
            return `/topics/${topic.id}/practice/division`;
        if (name.includes('смешанные') && !name.includes('десятичн') && !name.includes('отрицательными'))
            return `/topics/${topic.id}/practice/mixed`;

        return `/topics/${topic.id}/theory`;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-10">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-white mb-0.5">Тренажёр по математике</h1>
                <p className="text-gray-400 text-xs">Выберите класс и тему для тренировки.Тема будет считаться пройденной после того как вы решите 5 заданий по ней</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {grades.map((grade) => (
                    <div
                        key={grade.id}
                        className="bg-gray-800 rounded-lg shadow border border-gray-700 overflow-hidden hover:border-gray-600 transition-colors"
                    >
                        <div className="bg-primary-600 px-3 py-2">
                            <h3 className="text-base font-bold text-white">{grade.number} класс</h3>
                        </div>
                        <div className="p-3">
                            {grade.topics.length > 0 ? (
                                <ul className="space-y-1">
                                    {grade.topics.map((topic) => (
                                        <li key={topic.id}>
                                            <Link
                                                to={getPracticePath(topic)}
                                                className="flex items-center p-2 rounded-md hover:bg-gray-700 transition-colors group"
                                            >
                                                
                                                <span className="text-gray-300 group-hover:text-white transition-colors flex-1 text-xs">
                                                    {topic.name}
                                                </span>
                                                <svg
                                                    className="w-3.5 h-3.5 text-gray-500 group-hover:text-primary-400 transition-colors flex-shrink-0"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 text-center py-3 text-xs">Нет доступных тем</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentDashboard;