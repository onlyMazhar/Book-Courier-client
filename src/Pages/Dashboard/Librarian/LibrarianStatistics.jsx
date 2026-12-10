import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { useAuth } from '../../../Hooks/useAuth';
import { 
    BookOpen, 
    ShoppingCart, 
    DollarSign, 
    TrendingUp, 
    TrendingDown,
    Package,
    Clock,
    Star,
    Eye,
    Users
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

const LibrarianStatistics = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();

    // Fetch librarian statistics
    const { data: stats = {}, isLoading: statsLoading } = useQuery({
        queryKey: ['librarian-stats', user?.email],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/librarian/stats/${user.email}`);
            return data;
        },
        enabled: !!user?.email
    });

    // Fetch librarian activity data
    const { data: activityData = {}, isLoading: activityLoading } = useQuery({
        queryKey: ['librarian-activity', user?.email],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/librarian/activity/${user.email}`);
            return data;
        },
        enabled: !!user?.email
    });

    // Mock data fallback for development
    const mockStats = {
        totalBooks: 45,
        publishedBooks: 38,
        unpublishedBooks: 7,
        totalOrders: 156,
        pendingOrders: 12,
        completedOrders: 132,
        cancelledOrders: 12,
        totalEarnings: 18750,
        monthlyEarnings: 3200,
        averageRating: 4.6,
        totalViews: 2340,
        booksGrowth: 15.2,
        ordersGrowth: 8.7,
        earningsGrowth: 12.3
    };

    const mockActivityData = {
        monthlyEarnings: [
            { month: 'Jan', earnings: 2800, orders: 22 },
            { month: 'Feb', earnings: 2400, orders: 18 },
            { month: 'Mar', earnings: 3200, orders: 28 },
            { month: 'Apr', earnings: 2900, orders: 24 },
            { month: 'May', earnings: 3600, orders: 32 },
            { month: 'Jun', earnings: 3200, orders: 26 }
        ],
        bookCategories: [
            { name: 'Fiction', value: 35, color: '#0088FE' },
            { name: 'Science', value: 25, color: '#00C49F' },
            { name: 'History', value: 20, color: '#FFBB28' },
            { name: 'Biography', value: 12, color: '#FF8042' },
            { name: 'Others', value: 8, color: '#8884D8' }
        ],
        orderStatus: [
            { status: 'Completed', count: 132, color: '#10b981' },
            { status: 'Pending', count: 12, color: '#f59e0b' },
            { status: 'Cancelled', count: 12, color: '#ef4444' }
        ]
    };

    const currentStats = Object.keys(stats).length > 0 ? stats : mockStats;
    const currentActivityData = Object.keys(activityData).length > 0 ? activityData : mockActivityData;

    const pastelPalette = ['#fdbcb4', '#add8e6', '#e6e6fa', '#98ff98', '#facc15'];
    const statusPalette = ['#98ff98', '#e6e6fa', '#fdbcb4'];

    const StatCard = ({ title, value, icon: Icon, trend, trendValue, tile = "pink" }) => (
        <div className="clay-card is-static p-5 space-y-3">
            <div className="flex items-center justify-between">
                <div className={`icon-tile ${tile}`}>
                    <Icon size={22} strokeWidth={2} />
                </div>
                {trend && (
                    <span className={`pill text-xs ${trend === 'up' ? '' : 'pink'}`}>
                        {trend === 'up' ? <TrendingUp size={13} strokeWidth={2} /> : <TrendingDown size={13} strokeWidth={2} />}
                        {trendValue}%
                    </span>
                )}
            </div>
            <div>
                <h3 className="font-title text-3xl font-bold">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                </h3>
                <p className="text-sm font-semibold text-[var(--muted)]">{title}</p>
            </div>
        </div>
    );

    if (statsLoading || activityLoading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="clay-card is-static h-32 animate-pulse bg-[#e2e8f0]" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <span className="pill blue mb-2">Librarian Overview</span>
                <h1 className="text-2xl sm:text-3xl font-bold">Librarian Dashboard</h1>
                <p className="text-sm text-[var(--muted)] mt-1">Manage your book inventory and track performance</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Books" value={currentStats.totalBooks} icon={BookOpen} trend={currentStats.booksGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.booksGrowth)} tile="pink" />
                <StatCard title="Total Orders" value={currentStats.totalOrders} icon={ShoppingCart} trend={currentStats.ordersGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.ordersGrowth)} tile="blue" />
                <StatCard title="Total Earnings" value={`৳${currentStats.totalEarnings?.toLocaleString()}`} icon={DollarSign} trend={currentStats.earningsGrowth > 0 ? 'up' : 'down'} trendValue={Math.abs(currentStats.earningsGrowth)} tile="lavender" />
                <StatCard title="Average Rating" value={`${currentStats.averageRating}/5`} icon={Star} tile="mint" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Published Books" value={currentStats.publishedBooks} icon={Package} tile="pink" />
                <StatCard title="Pending Orders" value={currentStats.pendingOrders} icon={Clock} tile="blue" />
                <StatCard title="Monthly Earnings" value={`৳${currentStats.monthlyEarnings?.toLocaleString()}`} icon={DollarSign} tile="lavender" />
                <StatCard title="Total Views" value={currentStats.totalViews} icon={Eye} tile="mint" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-xl font-bold">Monthly Earnings</h3>
                        <span className="pill text-xs">Earnings (৳)</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={currentActivityData.monthlyEarnings}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" stroke="#2d3748" fontSize={12} tickLine={false} />
                            <YAxis stroke="#2d3748" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #2d3748', borderRadius: '14px' }} />
                            <Area type="monotone" dataKey="earnings" stroke="#2d3748" fill="#98ff98" fillOpacity={0.65} strokeWidth={2.5} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="clay-card is-static p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-xl font-bold">Monthly Orders</h3>
                        <span className="pill blue text-xs">Orders</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={currentActivityData.monthlyEarnings}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" stroke="#2d3748" fontSize={12} tickLine={false} />
                            <YAxis stroke="#2d3748" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #2d3748', borderRadius: '14px' }} />
                            <Bar dataKey="orders" fill="#add8e6" stroke="#2d3748" strokeWidth={2} radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="clay-card is-static p-6">
                    <h3 className="text-xl font-bold mb-4">Book Categories</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                            <Pie data={currentActivityData.bookCategories} cx="50%" cy="50%" innerRadius={50} outerRadius={95} paddingAngle={4} dataKey="value" stroke="#2d3748" strokeWidth={2}>
                                {currentActivityData.bookCategories.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={pastelPalette[index % pastelPalette.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #2d3748', borderRadius: '14px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-2 mt-3">
                        {currentActivityData.bookCategories.map((entry, index) => (
                            <span key={index} className="pill plain text-xs">
                                <span className="w-2.5 h-2.5 rounded-full border border-[var(--text)]" style={{ background: pastelPalette[index % pastelPalette.length] }} />
                                {entry.name} ({entry.value}%)
                            </span>
                        ))}
                    </div>
                </div>

                <div className="clay-card is-static p-6 space-y-5">
                    <h3 className="text-xl font-bold">Order Status & Goals</h3>
                    <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                            <Pie data={currentActivityData.orderStatus} cx="50%" cy="50%" innerRadius={35} outerRadius={65} paddingAngle={4} dataKey="count" stroke="#2d3748" strokeWidth={2}>
                                {currentActivityData.orderStatus.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={statusPalette[index % statusPalette.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #2d3748', borderRadius: '14px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-3">
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-sm font-bold">
                                <span>Monthly Orders</span>
                                <span>26/30</span>
                            </div>
                            <div className="progress"><span style={{ width: '86.7%' }} /></div>
                        </div>
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-sm font-bold">
                                <span>Monthly Earnings</span>
                                <span>৳3,200/৳4,000</span>
                            </div>
                            <div className="progress"><span style={{ width: '80%' }} /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LibrarianStatistics;