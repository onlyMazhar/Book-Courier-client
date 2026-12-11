import React from 'react';
import { Search, ShoppingCart, Truck, CheckCircle, BookOpen, Users, CreditCard, RotateCcw } from 'lucide-react';
import Container from '../../Components/Container';

const HowItWorksPage = () => {
    const steps = [
        {
            id: 1,
            icon: <Search size={48} />,
            title: "Browse & Search",
            description: "Explore our vast collection of books from local libraries across Dhaka",
            details: [
                "Search by title, author, or genre",
                "Filter by availability and location",
                "Read reviews and ratings",
                "Check book condition and rental period"
            ]
        },
        {
            id: 2,
            icon: <ShoppingCart size={48} />,
            title: "Select & Order",
            description: "Choose your books and place your order with secure payment",
            details: [
                "Add books to your cart",
                "Choose rental duration",
                "Select delivery address",
                "Pay securely via Stripe or mobile banking"
            ]
        },
        {
            id: 3,
            icon: <Truck size={48} />,
            title: "Fast Delivery",
            description: "Our delivery team brings your books to your doorstep within 24 hours",
            details: [
                "Same-day delivery in most areas",
                "Real-time tracking updates",
                "SMS notifications",
                "Contactless delivery options"
            ]
        },
        {
            id: 4,
            icon: <CheckCircle size={48} />,
            title: "Read & Return",
            description: "Enjoy your books and return them when you're done",
            details: [
                "Keep books for agreed rental period",
                "Request extensions if needed",
                "Schedule return pickup",
                "Rate and review your experience"
            ]
        }
    ];

    const features = [
        {
            icon: <BookOpen size={32} />,
            title: "Vast Collection",
            description: "Access to 50,000+ books from 500+ local librarians"
        },
        {
            icon: <Users size={32} />,
            title: "Trusted Network",
            description: "All librarians are verified and books are quality-checked"
        },
        {
            icon: <CreditCard size={32} />,
            title: "Secure Payments",
            description: "Multiple payment options with bank-level security"
        },
        {
            icon: <RotateCcw size={32} />,
            title: "Easy Returns",
            description: "Hassle-free return process with free pickup service"
        }
    ];

    const tileColors = ['accent', 'secondary', 'primary', 'accent'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill secondary">Step by Step</span>
                    <h1 className="text-4xl md:text-5xl font-bold">How Book Courier Works</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Getting your favorite books delivered has never been easier. Follow these four steps.
                    </p>
                </div>

                <div className="py-10 grid grid-cols-1 lg:grid-cols-2 gap-7">
                    {steps.map((step, index) => (
                        <div key={step.id} className="clay-card is-static p-6 sm:p-8 flex gap-5 items-start">
                            <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                {React.cloneElement(step.icon, { size: 22, strokeWidth: 2 })}
                            </div>
                            <div className="flex-1 space-y-3">
                                <span className="pill plain text-xs">Step {step.id}</span>
                                <h3 className="text-xl font-bold">{step.title}</h3>
                                <p className="text-sm text-[var(--muted)]">{step.description}</p>
                                <ul className="space-y-1.5 pt-1">
                                    {step.details.map((detail, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-xs font-bold">
                                            <span className="w-2 h-2 rounded-full bg-[var(--primary)] border border-[var(--line)]" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Why Choose Book Courier?</h2>
                        <p className="text-[var(--muted)]">Experience the best book delivery service in Dhaka</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div key={index} className="soft-card text-center flex flex-col items-center gap-3">
                                <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                    {React.cloneElement(feature.icon, { size: 22, strokeWidth: 2 })}
                                </div>
                                <h3 className="text-lg font-bold">{feature.title}</h3>
                                <p className="text-[var(--muted)] text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default HowItWorksPage;