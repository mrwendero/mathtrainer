import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

interface ProgressItem {
    topic_name: string;
    grade: number;
    completed: boolean;
    score: number;
}

interface StudentInfo {
    username: string;
    progress: ProgressItem[];
}

type GroupedData = Record<string, StudentInfo[]>;

const TeacherDashboard: React.FC = () => {
    const { user } = useAuth();
    const [data, setData] = useState<GroupedData>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get('http://localhost:8000/api/auth/teacher/dashboard/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` },
            })
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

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
                <h1 className="text-3xl font-bold text-white mb-1">Личный кабинет учителя</h1>
                <p className="text-gray-400">Учитель: {user?.username}</p>
            </div>

            {Object.entries(data).map(([group, students]) => (
                <div key={group} className="mb-8">
                    <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-gray-700">
                        Группа: {group}
                    </h2>
                    <div className="space-y-4">
                        {students.map((student) => (
                            <div
                                key={student.username}
                                className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden"
                            >
                                <div className="bg-gray-700 px-5 py-3">
                                    <h3 className="font-semibold text-white">{student.username}</h3>
                                </div>
                                <div className="p-4">
                                    <table className="w-full text-left text-sm">
                                        <thead>
                                            <tr className="text-gray-400 border-b border-gray-700">
                                                <th className="py-2 font-medium">Тема (класс)</th>
                                                <th className="py-2 font-medium text-center">Решено</th>
                                                <th className="py-2 font-medium text-center">Статус</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {student.progress.length > 0 ? (
                                                student.progress.map((p, i) => (
                                                    <tr key={i} className="border-b border-gray-700/50">
                                                        <td className="py-2 text-gray-300">
                                                            {p.topic_name} ({p.grade} кл.)
                                                        </td>
                                                        <td className="py-2 text-center text-gray-300">{p.score}</td>
                                                        <td className="py-2 text-center">
                                                            {p.completed ? (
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
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={3} className="py-4 text-center text-gray-500">
                                                        Нет данных о прогрессе
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {Object.keys(data).length === 0 && (
                <div className="text-center py-12 text-gray-400">Нет зарегистрированных учеников.</div>
            )}
        </div>
    );
};

export default TeacherDashboard;