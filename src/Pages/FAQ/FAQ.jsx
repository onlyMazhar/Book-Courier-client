import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle, BookOpen, Truck, CreditCard, Users, RotateCcw } from 'lucide-react';
import Container from '../../Components/Container';

const FAQPage = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Questions', icon: <HelpCircle size={20} /> },
        { id: 'ordering', name: 'Ordering', icon: <BookOpen size={20} /> },
        { id: 'delivery', name: 'Delivery', icon: <Truck size={20} /> },
        { id: 'payment', name: 'Payment', icon: <CreditCard size={20} /> },
        { id: 'account', name: 'Account', icon: <Users size={20} /> },
        { id: 'returns', name: 'Returns', icon: <RotateCcw size={20} /> }
    ];

    const faqs = [
        {
            id: 1,
            category: 'ordering',
            question: "How do I place an order on Book Courier?",
            answer: "Placing an order is simple! Browse our collection, select the books you want, add them to your cart, choose your delivery address and time slot, then complete payment. You'll receive a confirmation email with tracking details.",
            popular: true
        },
        {
            id: 2,
            category: 'delivery',
            question: "What are your delivery areas and times?",
            answer: "We deliver across Dhaka city in three zones: Zone A (Central Dhaka) - 12-18 hours, Zone B (Extended Areas) - 18-24 hours, and Zone C (Outer Areas) - 24-48 hours. We operate 7 days a week from 9 AM to 9 PM.",
            popular: true
        },
        {
            id: 3,
            category: 'payment',
            question: "What payment methods do you accept?",
            answer: "We accept all major credit and debit cards through Stripe, mobile banking (bKash, Nagad, Rocket), and cash on delivery. All online payments are secured with bank-level encryption.",
            popular: true
        },
        {
            id: 4,
            category: 'returns',
            question: "How do I return books?",
            answer: "Returning books is easy! Schedule a pickup through your account or call our support team. We'll collect the books from your address at no extra charge. Make sure books are in the same condition as received.",
            popular: true
        },
        {
            id: 5,
            category: 'account',
            question: "How do I create an account?",
            answer: "Click 'Sign Up' on our homepage, fill in your details, verify your email address, and you're ready to start browsing! You can also sign up using your Google or Facebook account for faster registration.",
            popular: false
        },
        {
            id: 6,
            category: 'ordering',
            question: "Can I modify or cancel my order?",
            answer: "You can modify or cancel your order within 2 hours of placing it, provided it hasn't been picked up from the librarian. Contact our support team immediately for assistance with order changes.",
            popular: false
        },
        {
            id: 7,
            category: 'delivery',
            question: "Do you deliver outside Dhaka?",
            answer: "Currently, we only deliver within Dhaka city and its immediate surrounding areas. We're working on expanding to other major cities in Bangladesh. Subscribe to our newsletter for updates.",
            popular: false
        },
        {
            id: 8,
            category: 'payment',
            question: "Is my payment information secure?",
            answer: "Absolutely! We use Stripe for payment processing, which provides bank-level security. We never store your complete card details on our servers. All transactions are encrypted and secure.",
            popular: false
        },
        {
            id: 9,
            category: 'returns',
            question: "What if I damage a book?",
            answer: "Minor wear and tear is acceptable. For significant damage, you'll be charged a replacement fee based on the book's condition and value. We recommend handling books with care and keeping them in a safe place.",
            popular: false
        },
        {
            id: 10,
            category: 'account',
            question: "How do I become a librarian?",
            answer: "To become a librarian, you need at least 50 books in good condition. Apply through our 'Become a Librarian' page, and our team will verify your collection and help you get started earning money from your books.",
            popular: true
        },
        {
            id: 11,
            category: 'ordering',
            question: "What book conditions do you offer?",
            answer: "We rate books as Excellent (like new), Very Good (minor wear), Good (some wear but readable), and Fair (significant wear but complete). All conditions are clearly marked on each book listing.",
            popular: false
        },
        {
            id: 12,
            category: 'delivery',
            question: "Can I track my delivery?",
            answer: "Yes! Once your order is confirmed, you'll receive tracking information via SMS and email. You can also track your order in real-time through your account dashboard.",
            popular: false
        },
        {
            id: 13,
            category: 'payment',
            question: "What happens if my payment fails?",
            answer: "If your payment fails, your order will be held for 24 hours. You can retry payment through your account or contact support for assistance. We'll help resolve any payment issues quickly.",
            popular: false
        },
        {
            id: 14,
            category: 'returns',
            question: "Can I extend my rental period?",
            answer: "Yes, you can extend your rental period if the book is available. Extensions are subject to additional fees and must be requested before the original due date through your account or by contacting support.",
            popular: false
        },
        {
            id: 15,
            category: 'account',
            question: "How do I reset my password?",
            answer: "Click 'Forgot Password' on the login page, enter your email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
            popular: false
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    const filteredFAQs = faqs.filter(faq => {
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const popularFAQs = faqs.filter(faq => faq.popular);

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-4">
                    <span className="pill accent">Help & Answers</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Find quick answers to common questions about Book Courier.
                    </p>

                    <div className="max-w-xl mx-auto relative pt-2">
                        <Search size={18} strokeWidth={2} className="absolute left-4 top-1/2 translate-y-[-30%] text-[var(--muted)]" />
                        <input
                            type="text"
                            placeholder="Search frequently asked questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="clay-input !pl-11"
                        />
                    </div>
                </div>

                <div className="py-8">
                    <div className="flex flex-wrap justify-center gap-2.5 mb-8">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`clay-btn sm ${selectedCategory === category.id ? 'tint-primary' : 'plain'}`}
                            >
                                {category.icon}
                                {category.name}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {filteredFAQs.map((faq, index) => (
                            <div key={faq.id} className="clay-card is-static overflow-hidden">
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[var(--page)] transition-colors cursor-pointer"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="pill secondary text-[11px] !py-0.5 !px-2.5 uppercase">{faq.category}</span>
                                            {faq.popular && <span className="pill accent text-[11px] !py-0.5 !px-2.5">Popular</span>}
                                        </div>
                                        <h3 className="text-base sm:text-lg font-bold">{faq.question}</h3>
                                    </div>
                                    <ChevronDown
                                        size={20}
                                        strokeWidth={2}
                                        className={`shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                {openIndex === index && (
                                    <div className="px-5 pb-5 border-t-2 border-[var(--border-subtle)] pt-4">
                                        <p className="text-[var(--muted)] text-sm leading-relaxed">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {filteredFAQs.length === 0 && (
                            <div className="clay-card is-static text-center p-10 space-y-2">
                                <HelpCircle size={32} className="mx-auto text-[var(--muted)]" />
                                <h3 className="text-xl font-bold">No questions found</h3>
                                <p className="text-sm text-[var(--muted)]">Try adjusting your search or selecting another category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default FAQPage;