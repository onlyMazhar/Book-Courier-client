import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { 
    Users, 
    BookOpen, 
    ShoppingCart, 
    DollarSign, 
    TrendingUp, 
    TrendingDown,
    Calendar,
    Eye,
    Star,
    Package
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

const AdminStatistics = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch dashboard statistics
    const { data: stats = {}, isLoading: statsLoading } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const { data } = await axiosSecure.get('/admin/stats');
            return data;
        }
    });

    // Fetch chart data
    const { data: chartData = {}, isLoading: chartLoading } = useQuery({
        queryKey: ['admin-charts'],
        queryFn: async () => {
            const { data } = await axiosSecure.get('/admin/charts');
            return data;
        }
    });

    // Mock data fallback for development
    const mockStats = {
        totalUsers: 1247,
        totalBooks: 3456,
        totalOrders: 892,
        totalRevenue: 45670,
        newUsersThisMonth: 156,
        newBooksThisMonth: 89,
        pendingOrders: 23,
        completedOrders: 869,
        userGrowth: 12.5,
        revenueGrowth: 8.3,
        orderGrowth: -2.1,
        bookGrowth: 15.7
    };

    const mockChartData = {
        monthlyRevenue: [
            { month: 'Jan', revenue: 4200, orders: 45 },
            { month: 'Feb', revenue: 3800, orders: 52 },
            { month: 'Mar', revenue: 5200, orders: 48 },
            { month: 'Apr', revenue: 4600, orders: 61 },
            { month: 'May', revenue: 5800, orders: 55 },
            { month: 'Jun', revenue: 6200, orders: 67 }
        ],
        categoryDistribution: [
            { name: 'Fiction', value: 35 },
            { name: 'Non-Fiction', value: 25 },
            { name: 'Science', value: 20 },
            { name: 'History', value: 12 },
            { name: 'Others', value: 8 }
        ],
        userActivity: [
            { day: 'Mon', active: 120, new: 12 },
            { day: 'Tue', active: 145, new: 19 },
            { day: 'Wed', active: 165, new: 15 },
            { day: 'Thu', active: 142, new: 22 },
            { day: 'Fri', active: 189, new: 28 },
            { day: 'Sat', active: 201, new: 31 },
            { day: 'Sun', active: 178, new: 25 }
        ]
    };

    const currentStats = Object.keys(stats).length > 0 ? stats : mockStats;
    const currentChartData = Object.keys(chartData).length > 0 ? chartData : mockChartData;

    const chartPalette = [
        'var(--tint-accent)',
        'var(--tint-secondary)',
        'var(--tint-primary)',
        'var(--accent)',
        'var(--primary)'
    ];
    const tooltipStyle = {
        backgroundColor: 'var(--bg)',
        border: '2px solid var(--line)',
        borderRadius: '14px',
        color: 'var(--text)'
    };

    const StatCard = ({ title, value, icon: Icon, trend, trendValue, tile = "accent" }) => (
        <div className="clay-card is-static p-5 space-y-4">
            <div className="flex items-center justify-between">
                <div className={`icon-tile ${tile}`}>
                    <Icon size={22} strokeWidth={2} />
                </div>
                {trend && (
                    <span className={`pill text-xs ${trend === 'up' ? '' : 'accent'}`}>
                        {trend === 'up' ? <TrendingUp size={13} strokeWidth={2} /> : <TrendingDown size={13} strokeWidth={2} />}
                        {trendValue}%
                    </span>
                )}
            </div>
            <div>
                <h3 className="font-title text-3xl font-bold">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                </h3>
                <p className="text-sm font-semibold text-[var(--muted)] mt-0.5">{title}</p>
            </div>
        </div>
    );

    if (statsLoading || chartLoading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="clay-card is-static h-32 animate-pulse bg-[var(--skeleton)]" />
                    ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="clay-card is-static h-72 animate-pulse bg-[var(--skeleton)]" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <span className="pill secondary mb-2">Admin Overview</span>
                <h1 className="text-2xl sm:text-3xl font-bold">Platform Analytics</h1>
                <p className="text-sm text-[var(--muted)] mt-1">Monitor your platform's performance and key metrics</p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Users" value={currentStats.totalUsers} icon={Users} trend={currentStats.userGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.userGrowth)} tile="accent" />
                <StatCard title="Total Books" value={currentStats.totalBooks} icon={BookOpen} trend={currentStats.bookGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.bookGrowth)} tile="secondary" />
                <StatCard title="Total Orders" value={currentStats.totalOrders} icon={ShoppingCart} trend={currentStats.orderGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.orderGrowth)} tile="primary" />
                <StatCard title="Total Revenue" value={`৳${currentStats.totalRevenue?.toLocaleString()}`} icon={DollarSign} trend={currentStats.revenueGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.revenueGrowth)} tile="accent" />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="New Users This Month" value={currentStats.newUsersThisMonth} icon={Users} tile="primary" />
                <StatCard title="New Books This Month" value={currentStats.newBooksThisMonth} icon={Package} tile="secondary" />
                <StatCard title="Pending Orders" value={currentStats.pendingOrders} icon={Calendar} tile="accent" />
                <StatCard title="Completed Orders" value={currentStats.completedOrders} icon={Star} tile="primary" />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-bold">Monthly Revenue</h3>
                            <p className="text-xs text-[var(--muted)]">Track earnings over time</p>
                        </div>
                        <span className="pill text-xs">Revenue (৳)</span>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={currentChartData.monthlyRevenue}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="month" stroke="var(--text)" fontSize={12} tickLine={false} />
                            <YAxis stroke="var(--text)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Area type="monotone" dataKey="revenue" stroke="var(--line)" fill="var(--tint-primary)" fillOpacity={0.8} strokeWidth={2.5} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-bold">Monthly Orders</h3>
                            <p className="text-xs text-[var(--muted)]">Order volume trends</p>
                        </div>
                        <span className="pill secondary text-xs">Orders</span>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={currentChartData.monthlyRevenue}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="month" stroke="var(--text)" fontSize={12} tickLine={false} />
                            <YAxis stroke="var(--text)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Bar dataKey="orders" fill="var(--tint-secondary)" stroke="var(--line)" strokeWidth={2} radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="clay-card is-static p-6">
                    <div className="mb-4">
                        <h3 className="text-xl font-bold">Book Categories</h3>
                        <p className="text-xs text-[var(--muted)]">Distribution of book genres</p>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                            <Pie data={currentChartData.categoryDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={105} paddingAngle={4} dataKey="value" stroke="var(--line)" strokeWidth={2}>
                                {currentChartData.categoryDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={chartPalette[index % chartPalette.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={tooltipStyle} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-3 mt-3">
                        {currentChartData.categoryDistribution.map((entry, index) => (
                            <span key={index} className="pill plain text-xs">
                                <span className="w-2.5 h-2.5 rounded-full border border-[var(--line)]" style={{ background: chartPalette[index % chartPalette.length] }} />
                                {entry.name} ({entry.value}%)
                            </span>
                        ))}
                    </div>
                </div>

                <div className="clay-card is-static p-6">
                    <div className="mb-4">
                        <h3 className="text-xl font-bold">Weekly User Activity</h3>
                        <p className="text-xs text-[var(--muted)]">User engagement patterns</p>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={currentChartData.userActivity}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="day" stroke="var(--text)" fontSize={12} tickLine={false} />
                            <YAxis stroke="var(--text)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Line type="monotone" dataKey="active" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--tint-primary)', stroke: 'var(--line)', strokeWidth: 2, r: 4 }} name="Active Users" />
                            <Line type="monotone" dataKey="new" stroke="var(--accent)" strokeWidth={2.5} dot={{ fill: 'var(--tint-accent)', stroke: 'var(--line)', strokeWidth: 2, r: 4 }} name="New Users" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminStatistics;