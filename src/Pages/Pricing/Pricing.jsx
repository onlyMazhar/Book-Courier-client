import React from 'react';
import { Check, BookOpen, Users, Crown, Zap } from 'lucide-react';
import Container from '../../Components/Container';

const PricingPage = () => {
    const pricingPlans = [
        {
            name: "Basic Reader",
            price: "Free",
            period: "Forever",
            description: "Perfect for casual readers who want to try our service",
            features: [
                "Browse 50,000+ books",
                "Standard delivery (24-48 hours)",
                "Basic customer support",
                "Return within 7 days",
                "Mobile app access"
            ],
            limitations: [
                "Delivery fee: ৳50 per order",
                "Maximum 2 books per order",
                "No priority support"
            ],
            buttonText: "Get Started",
            buttonClass: "btn-outline btn-primary",
            popular: false
        },
        {
            name: "Book Lover",
            price: "৳299",
            period: "per month",
            description: "Ideal for regular readers who want premium benefits",
            features: [
                "Everything in Basic",
                "Free delivery on all orders",
                "Express delivery (12-24 hours)",
                "Priority customer support",
                "Extended return period (14 days)",
                "Exclusive book recommendations",
                "Early access to new arrivals",
                "Maximum 5 books per order"
            ],
            limitations: [],
            buttonText: "Choose Plan",
            buttonClass: "btn-primary",
            popular: true
        },
        {
            name: "Librarian",
            price: "৳499",
            period: "per month",
            description: "For book owners who want to earn by sharing their collection",
            features: [
                "Everything in Book Lover",
                "List unlimited books",
                "Earn up to ৳15,000/month",
                "Professional book photography",
                "Marketing support",
                "Analytics dashboard",
                "Dedicated account manager",
                "Premium listing placement"
            ],
            limitations: [],
            buttonText: "Become Librarian",
            buttonClass: "btn-secondary",
            popular: false
        }
    ];

    const deliveryPricing = [
        { zone: "Zone A (Central Dhaka)", free: "Free", paid: "Free", express: "৳50" },
        { zone: "Zone B (Extended Areas)", free: "৳30", paid: "Free", express: "৳70" },
        { zone: "Zone C (Outer Areas)", free: "৳50", paid: "Free", express: "৳100" }
    ];

    const rentalPricing = [
        { category: "Fiction & Literature", price: "৳50-150", period: "7-14 days" },
        { category: "Academic & Textbooks", price: "৳100-300", period: "14-30 days" },
        { category: "Professional & Business", price: "৳80-200", period: "7-21 days" },
        { category: "Children's Books", price: "৳30-80", period: "7-14 days" },
        { category: "Rare & Collectible", price: "৳200-500", period: "7-14 days" }
    ];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill accent">Plans & Rates</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Simple, Transparent Pricing</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Choose the plan that works best for you. No hidden fees, cancel anytime.
                    </p>
                </div>

                <div className="py-10 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
                    {pricingPlans.map((plan, index) => (
                        <div key={index} className="clay-card is-static p-7 flex flex-col relative" style={plan.popular ? { background: 'var(--tint-secondary)' } : undefined}>
                            {plan.popular && (
                                <span className="pill accent self-center mb-3">
                                    <Crown size={14} strokeWidth={2} />
                                    Most Popular
                                </span>
                            )}
                            <div className="text-center mb-6 space-y-2">
                                <h3 className="text-2xl font-bold">{plan.name}</h3>
                                <div>
                                    <span className="font-title text-4xl font-bold">{plan.price}</span>
                                    {plan.period !== "Forever" && (
                                        <span className="text-sm text-[var(--muted)] ml-1.5">/{plan.period}</span>
                                    )}
                                </div>
                                <p className="text-sm text-[var(--muted)]">{plan.description}</p>
                            </div>

                            <div className="space-y-2.5 mb-6 flex-1">
                                {plan.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2.5 text-sm font-semibold">
                                        <Check size={16} strokeWidth={2.5} className="text-[var(--primary)] shrink-0" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                                {plan.limitations.map((limitation, idx) => (
                                    <div key={idx} className="flex items-center gap-2.5 text-sm text-[var(--muted)]">
                                        <span className="w-4 text-center font-bold">–</span>
                                        <span>{limitation}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`clay-btn w-full ${plan.popular ? '' : index === 0 ? 'plain' : 'secondary'}`}>
                                {plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Delivery Pricing</h2>
                        <p className="text-[var(--muted)]">Transparent delivery fees based on your location</p>
                    </div>

                    <div className="clay-card is-static overflow-hidden">
                        <div className="clay-table-wrap">
                            <table className="clay-table">
                                <thead>
                                    <tr>
                                        <th>Delivery Zone</th>
                                        <th>Basic Plan</th>
                                        <th>Book Lover Plan</th>
                                        <th>Express Delivery</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {deliveryPricing.map((zone, index) => (
                                        <tr key={index}>
                                            <td className="font-bold">{zone.zone}</td>
                                            <td>{zone.free}</td>
                                            <td><span className="pill text-xs">{zone.paid}</span></td>
                                            <td className="font-bold">{zone.express}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Book Rental Pricing</h2>
                        <p className="text-[var(--muted)]">Affordable rates for different book categories</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rentalPricing.map((category, index) => (
                            <div key={index} className="soft-card space-y-3">
                                <div className="flex items-center gap-3">
                                    <span className="icon-tile sm secondary"><BookOpen size={18} strokeWidth={2} /></span>
                                    <h3 className="font-bold">{category.category}</h3>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-[var(--muted)]">Rental Price</span>
                                    <span className="font-bold">{category.price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-[var(--muted)]">Rental Period</span>
                                    <span className="font-semibold">{category.period}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default PricingPage;