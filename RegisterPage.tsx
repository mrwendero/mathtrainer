import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const RegisterPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');
    const [role, setRole] = useState<'teacher' | 'student'>('student');
    const [group, setGroup] = useState('');
    const [errors, setErrors] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { register } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors([]);
        setLoading(true);
        try {
            const data: any = { username, password, password2, role };
            if (role === 'student') data.group = group;
            await register(data);
            navigate('/login');
        } catch (err: any) {
            const responseData = err.response?.data;
            if (responseData) {
                const msgs: string[] = [];
                Object.keys(responseData).forEach(field => {
                    const fieldErrors = responseData[field];
                    if (Array.isArray(fieldErrors)) {
                        fieldErrors.forEach(msg => msgs.push(`${field}: ${msg}`));
                    } else if (typeof fieldErrors === 'string') {
                        msgs.push(`${field}: ${fieldErrors}`);
                    }
                });
                if (responseData.detail && !msgs.length) {
                    msgs.push(responseData.detail);
                }
                setErrors(msgs.length ? msgs : ['Неизвестная ошибка регистрации']);
            } else {
                setErrors(['Ошибка соединения с сервером']);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
            <div className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 p-8 space-y-5">
                    <h2 className="text-2xl font-bold text-white text-center">Регистрация</h2>

                    {errors.length > 0 && (
                        <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                            <ul className="list-disc list-inside text-red-300 space-y-1">
                                {errors.map((msg, i) => <li key={i} className="text-sm">{msg}</li>)}
                            </ul>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Логин</label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Пароль</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Подтверждение пароля</label>
                        <input
                            type="password"
                            value={password2}
                            onChange={e => setPassword2(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Роль</label>
                        <select
                            value={role}
                            onChange={e => setRole(e.target.value as any)}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                        >
                            <option value="student">Ученик</option>
                            <option value="teacher">Учитель</option>
                        </select>
                    </div>

                    {role === 'student' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Группа (класс + буква)</label>
                            <input
                                type="text"
                                value={group}
                                onChange={e => setGroup(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                                placeholder="например, 5А"
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                </svg>
                                Регистрация...
                            </span>
                        ) : 'Зарегистрироваться'}
                    </button>

                    <p className="text-center text-gray-400 text-sm">
                        Уже есть аккаунт?{' '}
                        <Link to="/login" className="text-blue-400 hover:text-blue-300 underline transition-colors">
                            Войти
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;