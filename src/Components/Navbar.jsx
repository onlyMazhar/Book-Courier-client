import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import Container from './Container';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../Hooks/useAuth';
import useRole from '../Hooks/useRole';
import {
    Menu,
    X,
    Search,
    ShoppingCart,
    Heart,
    User,
    Settings,
    LogOut,
    LayoutDashboard,
    BookOpen,
    Users,
    Package,
    BarChart3,
    FileText,
    ChevronDown
} from 'lucide-react';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { user, userLogout } = useAuth();
    const [role, isRoleLoading] = useRole();
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
        setUserMenuOpen(false);
    }, [location]);

    const handleLogout = () => {
        userLogout();
        setUserMenuOpen(false);
    };

    // Navigation links based on authentication status
    const loggedOutLinks = [
        { to: '/', label: 'Home', end: true },
        { to: '/books', label: 'Books' },
            { to: '/dashboard', label: 'Dashboard' }
    ];

    // Navigation links based on authentication status and role
    const getLoggedInLinks = () => {
        const baseLinks = [
            { to: '/', label: 'Home', end: true },
            { to: '/books', label: 'Books' },
            { to: '/dashboard', label: 'Dashboard' }
        ];

        // Only show My Orders and Wishlist for customers (user role)
        if (role === 'user') {
            baseLinks.push(
                { to: '/dashboard/my-orders', label: 'My Orders' },
                { to: '/dashboard/wishlist', label: 'Wishlist' }
            );
        }

        return baseLinks;
    };

    const currentLinks = user ? getLoggedInLinks() : loggedOutLinks;

    // Role-based profile dropdown links
    const getProfileLinks = () => {
        const baseLinks = [
            { to: '/dashboard/my-profile', label: 'My Profile', icon: <User size={18} /> }
        ];

        // Only add My Orders and Wishlist for customers (user role)
        if (role === 'user') {
            baseLinks.push(
                { to: '/dashboard/my-orders', label: 'My Orders', icon: <Package size={18} /> },
                { to: '/dashboard/wishlist', label: 'Wishlist', icon: <Heart size={18} /> }
            );
        }

        if (role === 'admin') {
            return [
                ...baseLinks,
                { divider: true },
                { to: '/dashboard', label: 'Admin Dashboard', icon: <BarChart3 size={18} /> },
                { to: '/dashboard/manage-users', label: 'Manage Users', icon: <Users size={18} /> },
                { to: '/dashboard/manage-books', label: 'Manage Books', icon: <BookOpen size={18} /> }
            ];
        } else if (role === 'librarian') {
            return [
                ...baseLinks,
                { divider: true },
                { to: '/dashboard/my-inventories', label: 'My Books', icon: <BookOpen size={18} /> },
                { to: '/dashboard/add-book', label: 'Add Book', icon: <Package size={18} /> },
                { to: '/dashboard/manage-orders', label: 'Manage Orders', icon: <FileText size={18} /> }
            ];
        }

        return baseLinks;
    };

    const linkClass = ({ isActive }) =>
        `py-2 px-4 text-sm font-bold rounded-xl border-2 transition-colors ${isActive
            ? 'bg-[var(--tint-primary)] border-[var(--line)] text-[var(--text)]'
            : 'border-transparent text-[var(--text)] hover:bg-[var(--page)]'
        }`;

    return (
        <header className="sticky top-0 w-full z-50 pt-3 pb-2 bg-[var(--page)]/90 backdrop-blur-sm">
            <Container>
                <nav className={`clay-card is-static px-4 sm:px-6 transition-all ${scrolled ? 'py-2.5' : 'py-3'}`}>
                    <div className="flex items-center justify-between gap-3">
                        {/* Logo */}
                        <div className="flex items-center shrink-0">
                            <Logo />
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1.5">
                            {currentLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.end}
                                    className={linkClass}
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                        </div>

                        {/* Right Side Actions */}
                        <div className="flex items-center gap-2.5">
                            {/* Theme Toggle */}
                            <ThemeToggle variant="navbar" />

                            {/* Cart & Wishlist (only for customers) */}
                            {user && role === 'user' && (
                                <>
                                    <Link
                                        to="/dashboard/wishlist"
                                        className="icon-tile sm accent hidden sm:grid"
                                        aria-label="Wishlist"
                                    >
                                        <Heart size={18} strokeWidth={2} />
                                    </Link>
                                    <Link
                                        to="/dashboard/my-orders"
                                        className="icon-tile sm secondary hidden sm:grid relative"
                                        aria-label="My Orders"
                                    >
                                        <ShoppingCart size={18} strokeWidth={2} />
                                    </Link>
                                </>
                            )}

                            {/* User Profile or Login */}
                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="clay-btn plain sm !py-1.5 !pl-1.5 !pr-3"
                                    >
                                        <img
                                            className="w-7 h-7 rounded-full border-2 border-[var(--line)] object-cover"
                                            src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=random`}
                                            alt="Profile"
                                        />
                                        <span className="text-sm font-bold hidden md:block">
                                            {user?.displayName?.split(' ')[0] || 'User'}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            strokeWidth={2}
                                            className={`transition-transform ${userMenuOpen ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    {/* Profile Dropdown */}
                                    {userMenuOpen && (
                                        <div className="clay-card is-static absolute top-14 right-0 w-72 overflow-hidden z-50">
                                            {/* User Info Header */}
                                            <div className="p-4 border-b-2 border-[var(--line)]" style={{ background: 'var(--tint-secondary)' }}>
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        className="w-12 h-12 rounded-full border-2 border-[var(--line)] object-cover bg-[var(--bg)]"
                                                        src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=random`}
                                                        alt="Profile"
                                                    />
                                                    <div className="min-w-0">
                                                        <p className="font-bold truncate">{user?.displayName || 'User'}</p>
                                                        <p className="text-xs text-[var(--muted)] truncate">{user?.email}</p>
                                                        {!isRoleLoading && (
                                                            <span className="pill mt-1 capitalize text-xs">
                                                                {role}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Menu Items */}
                                            <div className="p-2 bg-[var(--bg)] space-y-1">
                                                {getProfileLinks().map((link, index) => (
                                                    link.divider ? (
                                                        <hr key={index} className="my-2 border-[var(--border-subtle)]" />
                                                    ) : (
                                                        <Link
                                                            key={link.to}
                                                            to={link.to}
                                                            className="clay-nav-item text-sm"
                                                        >
                                                            <span>{link.icon}</span>
                                                            <span>{link.label}</span>
                                                        </Link>
                                                    )
                                                ))}

                                                <hr className="my-2 border-[var(--border-subtle)]" />

                                                <button
                                                    onClick={handleLogout}
                                                    className="clay-btn tint-accent sm w-full justify-start"
                                                >
                                                    <LogOut size={16} strokeWidth={2} />
                                                    <span>Sign Out</span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link
                                        to="/login"
                                        className="clay-btn plain sm hidden sm:inline-flex"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="clay-btn sm"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="clay-btn plain sm !p-0 w-10 h-10 lg:hidden"
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden mt-4 pt-4 border-t-2 border-[var(--line)]">
                            <div className="flex flex-col space-y-2">
                                {currentLinks.map((link) => (
                                    <NavLink
                                        key={link.to}
                                        to={link.to}
                                        end={link.end}
                                        className={({ isActive }) =>
                                            `clay-nav-item ${isActive ? 'is-active' : ''}`
                                        }
                                    >
                                        {link.label}
                                    </NavLink>
                                ))}

                                {user && role === 'user' && (
                                    <>
                                        <hr className="my-1 border-[var(--border-subtle)]" />
                                        <Link to="/dashboard/wishlist" className="clay-nav-item">
                                            Wishlist
                                        </Link>
                                        <Link to="/dashboard/my-orders" className="clay-nav-item">
                                            My Orders
                                        </Link>
                                    </>
                                )}

                                {!user && (
                                    <Link to="/login" className="clay-btn plain sm mt-2">
                                        Log in
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </nav>
            </Container>
        </header>
    );
};

export default Navbar;