import React from 'react';
import { Truck, CreditCard, RotateCcw, Shield, Clock, Users } from 'lucide-react';

const FeaturedServices = () => {
    const services = [
        {
            id: 1,
            icon: <Truck size={40} />,
            title: "Express Delivery",
            description: "Same-day delivery across Dhaka city with real-time tracking",
            features: ["24-hour delivery", "Real-time tracking", "SMS notifications"],
            color: "from-blue-500 to-blue-600"
        },
        {
            id: 2,
            icon: <CreditCard size={40} />,
            title: "Secure Payments",
            description: "Multiple payment options with bank-level security",
            features: ["Stripe integration", "Mobile banking", "Cash on delivery"],
            color: "from-green-500 to-green-600"
        },
        {
            id: 3,
            icon: <RotateCcw size={40} />,
            title: "Easy Returns",
            description: "Hassle-free return policy within 7 days",
            features: ["7-day return", "Free pickup", "Instant refund"],
            color: "from-purple-500 to-purple-600"
        },
        {
            id: 4,
            icon: <Shield size={40} />,
            title: "Quality Assurance",
            description: "Every book is verified for condition and authenticity",
            features: ["Quality checked", "Authentic books", "Condition guarantee"],
            color: "from-orange-500 to-orange-600"
        },
        {
            id: 5,
            icon: <Clock size={40} />,
            title: "24/7 Support",
            description: "Round-the-clock customer service for all your needs",
            features: ["Live chat", "Phone support", "Email assistance"],
            color: "from-red-500 to-red-600"
        },
        {
            id: 6,
            icon: <Users size={40} />,
            title: "Community Network",
            description: "Connect with local librarians and book enthusiasts",
            features: ["Local librarians", "Book clubs", "Reading groups"],
            color: "from-cyan-500 to-cyan-600"
        }
    ];

    const tileColors = ['blue', 'mint', 'lavender', 'pink', 'star', 'blue'];

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <span className="pill mint">
                    <Shield size={14} strokeWidth={2} />
                    Services
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Services That Make Us Different
                </h2>
                <p className="text-[var(--muted)]">
                    Comprehensive delivery and library services designed for readers.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, idx) => (
                    <div key={service.id} className="soft-card flex flex-col gap-4">
                        <div className={`icon-tile ${tileColors[idx % tileColors.length]}`}>
                            {React.cloneElement(service.icon, { size: 22, strokeWidth: 2 })}
                        </div>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                        <p className="text-sm text-[var(--muted)] leading-relaxed">
                            {service.description}
                        </p>
                        <ul className="space-y-1.5 mt-auto pt-2">
                            {service.features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-2 text-xs font-bold">
                                    <span className="w-2 h-2 rounded-full bg-[var(--primary)] border border-[var(--text)]" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedServices;