import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface TopicProgress {
    topic_id: number;
    topic_name: string;
    score: number;
    completed: boolean;
}

type ProgressByGrade = Record<number, TopicProgress[]>;

const StudentProfile: React.FC = () => {
    const { user } = useAuth();
    const [progress, setProgress] = useState<ProgressByGrade>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get('http://localhost:8000/api/auth/progress/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` },
            })
            .then((res) => {
                setProgress(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const sortedGrades = Object.keys(progress).map(Number).sort((a, b) => a - b);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-1">Личный кабинет</h1>
                <p className="text-gray-400">Логин: {user?.username}</p>
                <p className="text-gray-400">Группа: {user?.group || 'Не указана'}</p>
            </div>

            {sortedGrades.map((grade) => (
                <div key={grade} className="mb-8">
                    <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-gray-700">
                        {grade} класс
                    </h2>
                    <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="bg-gray-700 text-gray-300">
                                    <th className="py-3 px-4 font-medium">Тема</th>
                                    <th className="py-3 px-4 font-medium text-center">Решено заданий</th>
                                    <th className="py-3 px-4 font-medium text-center">Статус</th>
                                </tr>
                            </thead>
                            <tbody>
                                {progress[grade]?.map((topic) => (
                                    <tr key={topic.topic_id} className="border-b border-gray-700/50">
                                        <td className="py-2 px-4 text-gray-300">{topic.topic_name}</td>
                                        <td className="py-2 px-4 text-center text-gray-300">{topic.score}</td>
                                        <td className="py-2 px-4 text-center">
                                            {topic.completed ? (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-300">
                                                    Пройдена
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-600 text-gray-400">
                                                    Не пройдена
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}

            {sortedGrades.length === 0 && (
                <div className="text-center py-12 text-gray-400">Прогресс пока не отслеживается.</div>
            )}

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

export default StudentProfile;