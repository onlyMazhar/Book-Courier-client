import {
    Home, ListPlus, Package, CircleDollarSign, Menu,
    User, LogOut, ChevronLeft, Settings, Bell,
    CircleUserRound, ShoppingBag,
    Heart, X
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useAuth } from '../Hooks/useAuth';
import useRole from '../Hooks/useRole';
import Logo from '../Components/Logo';
import ThemeToggle from '../Components/ThemeToggle';
import React, { useEffect, useRef, useState } from 'react';

const roleBasedMenu = {
    user: [
        { label: "Dashboard", path: "/dashboard", icon: Home },
        { label: "My Orders", path: "/dashboard/my-orders", icon: ShoppingBag },
        { label: "My Invoices", path: "/dashboard/my-invoices", icon: CircleDollarSign },
        { label: "My Profile", path: "/dashboard/my-profile", icon: CircleUserRound }, 
        { label: "My Wishlist", path: "/dashboard/wishlist", icon: Heart }
    ],

    librarian: [
        { label: "Dashboard", path: "/dashboard", icon: Home },
        { label: "Add Book", path: "/dashboard/add-book", icon: ListPlus },
        { label: "My Books", path: "/dashboard/my-inventories", icon: Package },
        { label: "Manage Orders", path: "/dashboard/manage-orders", icon: Settings },
        { label: "My Profile", path: "/dashboard/my-profile", icon: CircleUserRound },
    ],

    admin: [
        { label: "Dashboard", path: "/dashboard", icon: Home },
        { label: "Manage Users", path: "/dashboard/manage-users", icon: User },
        { label: "Manage Books", path: "/dashboard/manage-books", icon: Package },
        { label: "My Profile", path: "/dashboard/my-profile", icon: CircleUserRound },
    ],
};


const DashboardLayout = () => {
    const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
    const [sidebarOpen, setSidebarOpen] = useState(typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const { user, userLogout } = useAuth();
    const [role, isRoleLoading] = useRole();
    const location = useLocation();
    const menuToggleRef = useRef(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 767px)');
        const handleChange = (event) => {
            setIsMobile(event.matches);
            setSidebarOpen(!event.matches);
        };
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        setUserMenuOpen(false);
        if (isMobile) {
            setSidebarOpen(false);
        }
    }, [location, isMobile]);

    useEffect(() => {
        if (!isMobile || !sidebarOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSidebarOpen(false);
                menuToggleRef.current?.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMobile, sidebarOpen]);

    if (isRoleLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-[var(--page)]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    const sidebarMenu = roleBasedMenu[role] || [];
    const toggleSidebar = () => setSidebarOpen(prev => !prev);
    const handleUserLogout = () => {
        if (isMobile) setSidebarOpen(false);
        setUserMenuOpen(false);
        userLogout();
    };

    return (
        <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
            {/* Top Bar */}
            <header className="fixed top-0 left-0 right-0 h-16 bg-[var(--bg)] border-b-[3px] border-[var(--line)] px-4 flex items-center justify-between z-50">
                <div className="flex items-center gap-3">
                    <button
                        ref={menuToggleRef}
                        type="button"
                        onClick={toggleSidebar}
                        className="clay-btn plain sm !p-0 w-10 h-10"
                        aria-label="Toggle sidebar"
                        aria-expanded={sidebarOpen}
                        aria-controls="dashboard-sidebar"
                    >
                        {sidebarOpen ? <ChevronLeft size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
                    </button>
                    <Logo />
                </div>

                <div className="flex items-center gap-3">
                    <ThemeToggle variant="dashboard" />
                    <Link to="/" className="clay-btn plain sm hidden sm:inline-flex">
                        Site Home
                    </Link>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setUserMenuOpen(!userMenuOpen)}
                            className="clay-btn plain sm !py-1.5 !pl-1.5 !pr-3"
                        >
                            {user?.photoURL
                                ? <img className="w-7 h-7 rounded-full border-2 border-[var(--line)] object-cover" src={user.photoURL} alt="User" />
                                : <CircleUserRound size={24} strokeWidth={2} />
                            }
                            <span className="font-bold text-sm hidden sm:block">
                                {user?.displayName}
                            </span>
                        </button>

                        {userMenuOpen && (
                            <div className="clay-card is-static absolute top-13 right-0 w-64 overflow-hidden z-50">
                                <div className="p-4 border-b-2 border-[var(--line)]" style={{ background: 'var(--tint-secondary)' }}>
                                    <p className="font-bold truncate">{user?.displayName}</p>
                                    <p className="text-xs text-[var(--muted)] truncate">{user?.email}</p>
                                    <span className="pill mt-2 capitalize text-xs">
                                        {role}
                                    </span>
                                </div>
                                <div className="p-2 bg-[var(--bg)] space-y-1">
                                    <NavLink
                                        to="/dashboard/my-profile"
                                        onClick={() => setUserMenuOpen(false)}
                                        className="clay-nav-item text-sm"
                                    >
                                        <User size={16} strokeWidth={2} />
                                        Profile
                                    </NavLink>
                                    <hr className="my-1 border-[var(--border-subtle)]" />
                                    <button
                                        onClick={handleUserLogout}
                                        className="clay-btn tint-accent sm w-full justify-start"
                                    >
                                        <LogOut size={16} strokeWidth={2} />
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Mobile Drawer Backdrop */}
            <div
                className={`dashboard-drawer-backdrop md:hidden ${isMobile && sidebarOpen ? 'is-open' : ''}`}
                onClick={() => setSidebarOpen(false)}
                aria-hidden="true"
            />

            {/* Floating Mobile Drawer / Desktop Sidebar */}
            <aside
                id="dashboard-sidebar"
                aria-label="Dashboard navigation"
                aria-hidden={!sidebarOpen}
                inert={!sidebarOpen}
                className={`dashboard-drawer ${sidebarOpen ? 'is-open' : ''}`}
            >
                <nav className="p-4 space-y-1.5 overflow-y-auto">
                    <div className="flex items-center justify-between md:hidden pb-3 mb-2 border-b-2 border-[var(--border-subtle)]">
                        <span className="text-xs font-bold uppercase text-[var(--muted)]">Menu</span>
                        <button
                            type="button"
                            onClick={() => {
                                setSidebarOpen(false);
                                menuToggleRef.current?.focus();
                            }}
                            className="clay-btn plain sm !p-0 w-8 h-8"
                            aria-label="Close menu"
                        >
                            <X size={16} strokeWidth={2} />
                        </button>
                    </div>
                    {sidebarMenu.map(({ label, path, icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end
                            onClick={() => {
                                if (isMobile) setSidebarOpen(false);
                            }}
                            className={({ isActive }) =>
                                `clay-nav-item text-sm ${isActive ? 'is-active' : ''}`
                            }
                        >
                            {React.createElement(icon, { size: 18, strokeWidth: 2 })}
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t-2 border-[var(--border-subtle)]">
                    <button onClick={handleUserLogout} className="clay-btn tint-accent sm w-full">
                        <LogOut size={16} strokeWidth={2} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main */}
            <main className={`pt-20 px-4 pb-6 sm:px-6 lg:pt-24 lg:px-8 lg:pb-8 transition-all min-h-screen bg-[var(--page)] ${sidebarOpen ? 'md:ml-64' : ''}`}>
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;


