import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../Context/ThemeContext';

const ThemeToggle = ({ className = "", variant = "default" }) => {
    const { toggleTheme, isDark } = useTheme();

    const getButtonStyles = () => {
        switch (variant) {
            case 'navbar':
                return 'clay-btn plain sm !p-0 w-10 h-10';
            case 'dashboard':
                return 'clay-btn plain sm !p-0 w-10 h-10';
            default:
                return 'clay-btn plain sm !p-0 w-10 h-10';
        }
    };

    const label = `Switch to ${isDark ? 'light' : 'dark'} mode`;

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className={`relative inline-flex items-center justify-center transition-all duration-200 ${getButtonStyles()} ${className}`}
            title={label}
            aria-label={label}
        >
            <div className="relative w-5 h-5">
                <Sun
                    size={20}
                    strokeWidth={2}
                    className={`absolute inset-0 transition-all duration-300 ${
                        isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                    }`}
                />
                <Moon
                    size={20}
                    strokeWidth={2}
                    className={`absolute inset-0 transition-all duration-300 ${
                        isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                    }`}
                />
            </div>
        </button>
    );
};

export default ThemeToggle;
