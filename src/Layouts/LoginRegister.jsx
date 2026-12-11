import React from 'react';
import Logo from '../Components/Logo';
import ThemeToggle from '../Components/ThemeToggle';
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../Hooks/useAuth';
import Loader from '../Components/Loader';
import { BookOpen, Check } from 'lucide-react';

const LoginRegister = () => {
    const { user, loading } = useAuth();
    
    if (loading) {
        return (
            <div className="min-h-screen w-full flex justify-center items-center bg-[var(--page)]">
                <Loader />
            </div>
        );
    }
    
    if (user) {
        return <Navigate to={'/'} />;
    }

    const highlights = [
        'Thousands of books available',
        'Fast delivery within 24 hours',
        'Affordable rental prices',
        'Community of book lovers'
    ];
    
    return (
        <div className="min-h-screen bg-[var(--page)] text-[var(--text)] flex flex-col">
            <div className="px-6 py-4 flex justify-between items-center max-w-7xl w-full mx-auto">
                <Logo />
                <ThemeToggle />
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-12 gap-8 items-center">
                {/* Left side - Form */}
                <div className="w-full max-w-md mx-auto">
                    <div className="clay-card is-static p-6 sm:p-8">
                        <Outlet />
                    </div>
                </div>
                
                {/* Right side - Playful Clay Feature Panel */}
                <div className="hidden lg:block">
                    <div className="clay-card is-static p-10 space-y-6" style={{ background: 'var(--tint-secondary)' }}>
                        <div className="icon-tile primary" style={{ width: 64, height: 64 }}>
                            <BookOpen size={30} strokeWidth={2} />
                        </div>
                        <div className="space-y-3">
                            <span className="pill plain">Community Library</span>
                            <h2 className="text-3xl font-bold">Welcome to BookCourier</h2>
                            <p className="text-base text-[var(--muted)]">
                                Discover, rent, and enjoy thousands of books from our community of readers and librarians.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-3 pt-2">
                            {highlights.map((text, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-[var(--bg)] border-2 border-[var(--line)] rounded-2xl px-4 py-3 font-bold text-sm">
                                    <span className={`icon-tile sm ${idx % 2 === 0 ? 'primary' : 'accent'}`} style={{ width: 28, height: 28 }}>
                                        <Check size={16} strokeWidth={2.5} />
                                    </span>
                                    <span>{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginRegister;