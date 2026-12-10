import React from 'react';
import { Link } from 'react-router';
import logo from '../assets/logo.png';

const Logo = () => {
    return (
        <Link to={'/'} className="inline-flex items-center gap-2.5 text-2xl font-bold font-title text-[var(--text)] no-underline">
            <span className="icon-tile sm" style={{ background: 'var(--mint)' }}>
                <img className="w-6 h-6 object-contain" src={logo} alt="Book Courier Logo" />
            </span>
            <span>
                Book<span className="text-[var(--primary)]">Courier</span>
            </span>
        </Link>
    );
};

export default Logo;