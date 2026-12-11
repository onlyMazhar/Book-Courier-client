import React from 'react';
import { BookOpen, DollarSign, Users, TrendingUp, CheckCircle, Star, ArrowRight } from 'lucide-react';
import Container from '../../Components/Container';

const BecomeLibrarianPage = () => {
    const benefits = [
        {
            icon: <DollarSign size={32} />,
            title: "Earn Extra Income",
            description: "Make ৳5,000 - ৳20,000 per month by sharing your book collection",
            details: "Turn your unused books into a steady income stream"
        },
        {
            icon: <Users size={32} />,
            title: "Build Community",
            description: "Connect with fellow book lovers and help spread knowledge",
            details: "Be part of Dhaka's largest book-sharing community"
        },
        {
            icon: <BookOpen size={32} />,
            title: "Share Knowledge",
            description: "Help others access books they need for education and entertainment",
            details: "Make a positive impact on literacy and learning"
        },
        {
            icon: <TrendingUp size={32} />,
            title: "Flexible Schedule",
            description: "Work on your own terms with complete flexibility",
            details: "No fixed hours, work when it suits you"
        }
    ];

    const requirements = [
        "Own at least 50 books in good condition",
        "Reliable internet connection for managing listings",
        "Available for book handovers during business hours",
        "Commitment to maintaining book quality",
        "Basic smartphone for communication and updates"
    ];

    const steps = [
        {
            step: 1,
            title: "Apply Online",
            description: "Fill out our simple application form with your details and book collection information."
        },
        {
            step: 2,
            title: "Book Verification",
            description: "Our team will visit to verify your books and help you set up your digital catalog."
        },
        {
            step: 3,
            title: "Training & Setup",
            description: "Get trained on our platform and learn best practices for book management."
        },
        {
            step: 4,
            title: "Start Earning",
            description: "Your books go live on our platform and you start receiving rental requests."
        }
    ];

    // const testimonials = [
    //     {
    //         name: "Rashida Begum",
    //         location: "Dhanmondi",
    //         earnings: "৳12,000/month",
    //         books: "150 books",
    //         quote: "I never thought my old textbooks could earn me this much! It's been 8 months and I'm consistently making good money.",
    //         rating: 5
    //     },
    //     {
    //         name: "Ahmed Hassan",
    //         location: "Gulshan",
    //         earnings: "৳18,500/month",
    //         books: "280 books",
    //         quote: "Being a librarian on Book Courier has been amazing. The platform is easy to use and the support team is very helpful.",
    //         rating: 5
    //     },
    //     {
    //         name: "Fatima Khan",
    //         location: "Uttara",
    //         earnings: "৳8,200/month",
    //         books: "95 books",
    //         quote: "Perfect side income! I work full-time but this gives me extra money without much effort. Highly recommend!",
    //         rating: 5
    //     }
    // ];

    const faqs = [
        {
            question: "How much can I earn as a librarian?",
            answer: "Earnings vary based on your collection size and book demand. Beginners typically earn ৳5,000-8,000/month, while active librarians can earn ৳12,000-20,000/month."
        },
        {
            question: "What types of books are in demand?",
            answer: "Academic textbooks, professional development books, popular fiction, and children's books are most in demand. Rare and specialized books also command premium rates."
        },
        {
            question: "Do I need to handle delivery myself?",
            answer: "No! We handle all pickup and delivery. You just need to be available when our team comes to collect books from renters."
        },
        {
            question: "What if my book gets damaged?",
            answer: "We have insurance coverage for all books. If a book gets damaged during rental, you'll be compensated based on the book's condition and value."
        },
        {
            question: "How do I set rental prices?",
            answer: "We provide pricing guidelines based on book category, condition, and market demand. You have the flexibility to adjust prices within recommended ranges."
        }
    ];

    const tileColors = ['primary', 'secondary', 'accent', 'primary'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-4">
                    <span className="pill primary">Join the Network</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Become a Librarian</h1>
                    <p className="text-lg text-[var(--muted)] leading-relaxed">
                        Turn your book collection into a source of income while helping your community access great books.
                    </p>
                    <div className="pt-2">
                        <button className="clay-btn">Apply Now</button>
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-2">Why Become a Librarian?</h2>
                        <p className="text-[var(--muted)]">Join a community that values knowledge sharing</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="soft-card text-center flex flex-col items-center gap-3">
                                <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                    {React.cloneElement(benefit.icon, { size: 22, strokeWidth: 2 })}
                                </div>
                                <h3 className="text-lg font-bold">{benefit.title}</h3>
                                <p className="text-[var(--muted)] text-sm">{benefit.description}</p>
                                <p className="text-xs text-[var(--muted)]">{benefit.details}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Requirements</h2>
                        <p className="text-[var(--muted)]">Simple requirements to get started as a librarian</p>
                    </div>

                    <div className="max-w-2xl mx-auto clay-card is-static p-6 space-y-3">
                        {requirements.map((requirement, index) => (
                            <div key={index} className="flex items-center gap-3 py-2 border-b border-[var(--border-subtle)] last:border-b-0">
                                <CheckCircle size={20} strokeWidth={2} className="text-[var(--primary)] shrink-0" />
                                <span className="font-semibold text-sm">{requirement}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-2">How to Get Started</h2>
                        <p className="text-[var(--muted)]">Simple 4-step process to become a librarian</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, index) => (
                            <div key={index} className="clay-card is-static p-6 text-center space-y-3">
                                <div className={`icon-tile mx-auto font-title font-bold text-xl ${tileColors[index % tileColors.length]}`}>
                                    {step.step}
                                </div>
                                <h3 className="text-lg font-bold">{step.title}</h3>
                                <p className="text-[var(--muted)] text-sm">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="clay-card is-static p-6">
                                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                                <p className="text-[var(--muted)] text-sm leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default BecomeLibrarianPage;