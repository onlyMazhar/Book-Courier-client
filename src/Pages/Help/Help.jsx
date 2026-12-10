import React, { useState } from 'react';
import { Search, BookOpen, Truck, CreditCard, RotateCcw, Users, MessageCircle, Phone, Mail } from 'lucide-react';
import Container from '../../Components/Container';

const HelpPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Topics', icon: <BookOpen size={20} /> },
        { id: 'ordering', name: 'Ordering', icon: <BookOpen size={20} /> },
        { id: 'delivery', name: 'Delivery', icon: <Truck size={20} /> },
        { id: 'payment', name: 'Payment', icon: <CreditCard size={20} /> },
        { id: 'returns', name: 'Returns', icon: <RotateCcw size={20} /> },
        { id: 'account', name: 'Account', icon: <Users size={20} /> }
    ];

    const helpArticles = [
        {
            id: 1,
            category: 'ordering',
            title: 'How to place your first order',
            description: 'Step-by-step guide to ordering books on Book Courier',
            content: 'Learn how to browse books, add them to cart, and complete your order...',
            popular: true
        },
        {
            id: 2,
            category: 'delivery',
            title: 'Delivery times and areas',
            description: 'Understanding our delivery zones and expected delivery times',
            content: 'We deliver across Dhaka city with different time zones...',
            popular: true
        },
        {
            id: 3,
            category: 'payment',
            title: 'Payment methods and security',
            description: 'All about our secure payment options',
            content: 'We accept credit cards, mobile banking, and cash on delivery...',
            popular: false
        },
        {
            id: 4,
            category: 'returns',
            title: 'How to return books',
            description: 'Easy steps to return books when you\'re done reading',
            content: 'Returning books is simple with our pickup service...',
            popular: true
        },
        {
            id: 5,
            category: 'account',
            title: 'Managing your account',
            description: 'Update profile, change password, and manage preferences',
            content: 'Keep your account information up to date...',
            popular: false
        },
        {
            id: 6,
            category: 'ordering',
            title: 'Understanding book conditions',
            description: 'What our book condition ratings mean',
            content: 'We rate all books from Excellent to Good condition...',
            popular: false
        },
        {
            id: 7,
            category: 'delivery',
            title: 'Tracking your delivery',
            description: 'How to track your book delivery in real-time',
            content: 'Get real-time updates on your delivery status...',
            popular: true
        },
        {
            id: 8,
            category: 'payment',
            title: 'Refunds and billing',
            description: 'Understanding our refund policy and billing process',
            content: 'Learn about our transparent refund and billing policies...',
            popular: false
        }
    ];

    const quickActions = [
        {
            title: 'Track Your Order',
            description: 'Check the status of your current orders',
            icon: <Truck size={24} />,
            action: 'Track Now',
            color: 'bg-blue-500'
        },
        {
            title: 'Return a Book',
            description: 'Schedule a pickup for book returns',
            icon: <RotateCcw size={24} />,
            action: 'Schedule Return',
            color: 'bg-green-500'
        },
        {
            title: 'Payment Issues',
            description: 'Get help with payment problems',
            icon: <CreditCard size={24} />,
            action: 'Get Help',
            color: 'bg-purple-500'
        },
        {
            title: 'Account Settings',
            description: 'Update your profile and preferences',
            icon: <Users size={24} />,
            action: 'Manage Account',
            color: 'bg-orange-500'
        }
    ];

    const contactOptions = [
        {
            method: 'Live Chat',
            description: 'Chat with our support team',
            availability: 'Available 24/7',
            icon: <MessageCircle size={24} />,
            action: 'Start Chat',
            color: 'bg-primary'
        },
        {
            method: 'Phone Support',
            description: 'Call us for immediate help',
            availability: '9 AM - 9 PM daily',
            icon: <Phone size={24} />,
            action: 'Call Now',
            color: 'bg-secondary'
        },
        {
            method: 'Email Support',
            description: 'Send us a detailed message',
            availability: 'Response within 24 hours',
            icon: <Mail size={24} />,
            action: 'Send Email',
            color: 'bg-accent'
        }
    ];

    const filteredArticles = helpArticles.filter(article => {
        const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            article.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const popularArticles = helpArticles.filter(article => article.popular);

    const tileColors = ['blue', 'mint', 'lavender', 'pink'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-4">
                    <span className="pill lavender">Help Center</span>
                    <h1 className="text-4xl md:text-5xl font-bold">How Can We Help You?</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Find answers to common questions or reach out to our support team.
                    </p>

                    <div className="max-w-xl mx-auto relative pt-2">
                        <Search size={18} strokeWidth={2} className="absolute left-4 top-1/2 translate-y-[-30%] text-[var(--muted)]" />
                        <input
                            type="text"
                            placeholder="Search for help articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="clay-input !pl-11"
                        />
                    </div>
                </div>

                <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {quickActions.map((action, index) => (
                        <div key={index} className="clay-card is-static p-6 flex flex-col gap-3">
                            <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                {action.icon}
                            </div>
                            <h3 className="text-lg font-bold">{action.title}</h3>
                            <p className="text-[var(--muted)] text-sm flex-1">{action.description}</p>
                            <button className="clay-btn plain sm w-full mt-2">{action.action}</button>
                        </div>
                    ))}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Browse Help Topics</h2>
                        <p className="text-[var(--muted)]">Find articles organized by category</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2.5 mb-8">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`clay-btn sm ${selectedCategory === category.id ? 'mint' : 'plain'}`}
                            >
                                {category.icon}
                                {category.name}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredArticles.map((article) => (
                            <div key={article.id} className="soft-card space-y-2.5">
                                <div className="flex items-center gap-2">
                                    <span className="pill lavender text-[11px] !py-0.5 !px-2.5 uppercase">{article.category}</span>
                                    {article.popular && <span className="pill star text-[11px] !py-0.5 !px-2.5">Popular</span>}
                                </div>
                                <h3 className="text-lg font-bold">{article.title}</h3>
                                <p className="text-[var(--muted)] text-sm">{article.description}</p>
                            </div>
                        ))}
                    </div>

                    {filteredArticles.length === 0 && (
                        <div className="clay-card is-static text-center p-10 mt-6">
                            <p className="text-[var(--muted)] font-semibold">No articles found matching your search.</p>
                        </div>
                    )}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Still Need Help?</h2>
                        <p className="text-[var(--muted)]">Contact our support team for personalized assistance</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {contactOptions.map((option, index) => (
                            <div key={index} className="clay-card is-static p-6 text-center flex flex-col items-center gap-3">
                                <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                    {option.icon}
                                </div>
                                <h3 className="text-xl font-bold">{option.method}</h3>
                                <p className="text-sm text-[var(--muted)]">{option.description}</p>
                                <span className="pill plain text-xs">{option.availability}</span>
                                <button className="clay-btn sm w-full mt-2">{option.action}</button>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default HelpPage;