import React from 'react';
import { Truck, ShieldCheck, Library, Wallet } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            id: 1,
            icon: <Truck size={24} strokeWidth={2} />,
            tileClass: 'accent',
            title: "Lightning Fast Delivery",
            description: "Get your favorite books delivered to your doorstep within 24 hours across Dhaka city."
        },
        {
            id: 2,
            icon: <ShieldCheck size={24} strokeWidth={2} />,
            tileClass: 'primary',
            title: "Secure Payments",
            description: "Enjoy peace of mind with our Stripe-integrated secure payment gateway for every order."
        },
        {
            id: 3,
            icon: <Library size={24} strokeWidth={2} />,
            tileClass: 'secondary',
            title: "Verified Libraries",
            description: "We partner with trusted local libraries and librarians to ensure authentic and quality books."
        },
        {
            id: 4,
            icon: <Wallet size={24} strokeWidth={2} />,
            tileClass: 'primary',
            title: "Affordable Rates",
            description: "No hidden costs. Get access to a massive collection of books at competitive rental prices."
        }
    ];

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <span className="pill accent">Why Book Courier</span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Why Readers Love Book Courier
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                    <div key={feature.id} className="soft-card flex flex-col gap-4">
                        <div className={`icon-tile ${feature.tileClass}`}>
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold">{feature.title}</h3>
                        <p className="text-[var(--muted)] text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WhyChooseUs;