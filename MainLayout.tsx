import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const MainLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
           
            <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-12">
                        
                        <div className="flex items-center space-x-4">
                            <Link to="/dashboard" className="flex items-center space-x-1.5">
                                <span className="text-base font-bold text-primary-400">MathTrainerbyZA</span>
                            </Link>
                            <nav className="hidden md:flex space-x-1">
                                <Link
                                    to="/dashboard"
                                    className="text-gray-400 hover:text-white px-1.5 py-0.5 rounded text-xs font-medium transition-colors"
                                >
                                    Темы
                                </Link>
                                <Link
                                    to="/profile"
                                    className="text-gray-400 hover:text-white px-1.5 py-0.5 rounded text-xs font-medium transition-colors"
                                >
                                    Прогресс
                                </Link>
                            </nav>
                        </div>

                       
                        <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-400 hidden sm:block">
                                {user?.username}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center px-2 py-1 border border-gray-600 text-xs font-medium rounded text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors"
                            >
                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Выйти из аккаунта
                            </button>
                        </div>
                    </div>
                </div>
            </header>

           
            <main className="flex-1">
                <div className="max-w-7xl mx-auto py-4 px-3 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </main>

            <footer className="bg-gray-800 border-t border-gray-700 py-2">
                <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500">
                    2026 MathTrainer. VKR
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;