import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { useAuth } from '../../../Hooks/useAuth';
import {
    BookOpen,
    ShoppingCart,
    Heart,
    Clock,
    Star,
    TrendingUp,
    Calendar,
    Package,
    DollarSign
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    Area,
    AreaChart
} from 'recharts';

const UserStatistics = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();

    // Fetch user statistics
    const { data: stats = {}, isLoading: statsLoading } = useQuery({
        queryKey: ['user-stats', user?.email],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/user/stats/${user.email}`);
            return data;
        },
        enabled: !!user?.email
    });

    // Fetch user activity data
    const { data: activityData = {}, isLoading: activityLoading } = useQuery({
        queryKey: ['user-activity', user?.email],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/user/activity/${user.email}`);
            return data;
        },
        enabled: !!user?.email
    });

    // Mock data fallback for development
    const mockStats = {
        totalOrders: 12,
        completedOrders: 8,
        pendingOrders: 3,
        cancelledOrders: 1,
        totalSpent: 2450,
        booksRead: 15,
        wishlistItems: 7,
        averageRating: 4.3,
        memberSince: '2024-01-15',
        favoriteCategory: 'Fiction'
    };

    const mockActivityData = {
        monthlyOrders: [
            { month: 'Jan', orders: 2, spent: 340 },
            { month: 'Feb', orders: 1, spent: 180 },
            { month: 'Mar', orders: 3, spent: 520 },
            { month: 'Apr', orders: 2, spent: 380 },
            { month: 'May', orders: 3, spent: 640 },
            { month: 'Jun', orders: 1, spent: 390 }
        ],
        categoryPreferences: [
            { name: 'Fiction', value: 40 },
            { name: 'Science', value: 25 },
            { name: 'History', value: 20 },
            { name: 'Biography', value: 15 }
        ],
        readingProgress: [
            { week: 'Week 1', books: 2 },
            { week: 'Week 2', books: 3 },
            { week: 'Week 3', books: 1 },
            { week: 'Week 4', books: 4 }
        ]
    };

    const currentStats = Object.keys(stats).length > 0 ? stats : mockStats;
    const currentActivityData = Object.keys(activityData).length > 0 ? activityData : mockActivityData;

    const chartPalette = [
        'var(--tint-accent)',
        'var(--tint-secondary)',
        'var(--tint-primary)',
        'var(--accent)'
    ];
    const tooltipStyle = {
        backgroundColor: 'var(--bg)',
        border: '2px solid var(--line)',
        borderRadius: '14px',
        color: 'var(--text)'
    };

    const StatCard = ({ title, value, icon: Icon, tile = "accent", subtitle }) => (
        <div className="clay-card is-static p-5 space-y-3">
            <div className={`icon-tile ${tile}`}>
                <Icon size={22} strokeWidth={2} />
            </div>
            <div>
                <h3 className="font-title text-3xl font-bold">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                </h3>
                <p className="text-sm font-semibold text-[var(--muted)]">{title}</p>
                {subtitle && <p className="text-xs text-[var(--muted)] mt-0.5">{subtitle}</p>}
            </div>
        </div>
    );

    if (statsLoading || activityLoading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="clay-card is-static h-32 animate-pulse bg-[var(--skeleton)]" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <span className="pill primary mb-2">Personal Dashboard</span>
                <h1 className="text-2xl sm:text-3xl font-bold">Your Reading Journey</h1>
                <p className="text-sm text-[var(--muted)] mt-1">Track your reading progress and rental activity</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Orders" value={currentStats.totalOrders} icon={ShoppingCart} tile="accent" subtitle="All time rentals" />
                <StatCard title="Books Read" value={currentStats.booksRead} icon={BookOpen} tile="secondary" subtitle="Completed readings" />
                <StatCard title="Wishlist Items" value={currentStats.wishlistItems} icon={Heart} tile="primary" subtitle="Books to read" />
                <StatCard title="Total Spent" value={`৳${currentStats.totalSpent?.toLocaleString()}`} icon={DollarSign} tile="accent" subtitle="Lifetime spending" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Completed Orders" value={currentStats.completedOrders} icon={Package} tile="primary" />
                <StatCard title="Pending Orders" value={currentStats.pendingOrders} icon={Clock} tile="secondary" />
                <StatCard title="Average Rating" value={`${currentStats.averageRating}/5`} icon={Star} tile="accent" />
                <StatCard title="Member Since" value={new Date(currentStats.memberSince).getFullYear()} icon={Calendar} tile="primary" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-xl font-bold">Monthly Activity</h3>
                        <span className="pill text-xs">Orders</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={currentActivityData.monthlyOrders}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="month" stroke="var(--text)" fontSize={12} tickLine={false} />
                            <YAxis stroke="var(--text)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Area type="monotone" dataKey="orders" stroke="var(--line)" fill="var(--tint-primary)" fillOpacity={0.8} strokeWidth={2.5} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-xl font-bold">Monthly Spending</h3>
                        <span className="pill secondary text-xs">Amount (৳)</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={currentActivityData.monthlyOrders}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="month" stroke="var(--text)" fontSize={12} tickLine={false} />
                            <YAxis stroke="var(--text)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Bar dataKey="spent" fill="var(--tint-secondary)" stroke="var(--line)" strokeWidth={2} radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Reading Preferences & Goals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="clay-card is-static p-6">
                    <h3 className="text-xl font-bold mb-4">Reading Preferences</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                            <Pie data={currentActivityData.categoryPreferences} cx="50%" cy="50%" innerRadius={50} outerRadius={95} paddingAngle={4} dataKey="value" stroke="var(--line)" strokeWidth={2}>
                                {currentActivityData.categoryPreferences.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={chartPalette[index % chartPalette.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={tooltipStyle} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-2 mt-3">
                        {currentActivityData.categoryPreferences.map((entry, index) => (
                            <span key={index} className="pill plain text-xs">
                                <span className="w-2.5 h-2.5 rounded-full border border-[var(--line)]" style={{ background: chartPalette[index % chartPalette.length] }} />
                                {entry.name} ({entry.value}%)
                            </span>
                        ))}
                    </div>
                </div>

                <div className="clay-card is-static p-6 space-y-5">
                    <h3 className="text-xl font-bold">Reading Goals</h3>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-sm font-bold">
                                <span>Monthly Goal</span>
                                <span>3/5 books</span>
                            </div>
                            <div className="progress"><span style={{ width: '60%' }} /></div>
                        </div>
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-sm font-bold">
                                <span>Yearly Goal</span>
                                <span>15/24 books</span>
                            </div>
                            <div className="progress"><span style={{ width: '62.5%' }} /></div>
                        </div>
                    </div>

                    <div className="pt-2 space-y-2.5">
                        <h4 className="font-bold text-base">Achievements</h4>
                        <div className="flex flex-wrap gap-2">
                            <span className="pill accent text-xs"><Star size={13} strokeWidth={2} /> First Order</span>
                            <span className="pill secondary text-xs"><BookOpen size={13} strokeWidth={2} /> Bookworm</span>
                            <span className="pill primary text-xs"><TrendingUp size={13} strokeWidth={2} /> Regular Reader</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserStatistics;