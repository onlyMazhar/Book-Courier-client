import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import logo from '../assets/logo.png';
import logoDark from '../assets/logo-dark.png';

const getIsDark = () => {
    const root = document.documentElement;
    return root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark';
};

const Logo = () => {
    const [isDark, setIsDark] = useState(getIsDark);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDark(getIsDark());
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class', 'data-theme'],
        });

        return () => observer.disconnect();
    }, []);

    return (
        <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-2xl font-bold font-title text-[var(--text)] no-underline"
        >
            <span className="icon-tile sm primary">
                <img
                    className="w-6 h-6 object-contain"
                    src={isDark ? logo : logoDark}
                    alt="Book Courier Logo"
                />
            </span>
            <span>
                Book<span className="text-[var(--primary)]">Courier</span>
            </span>
        </Link>
    );
};

export default Logo;