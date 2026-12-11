import React from 'react';
import { Search, ShoppingCart, Truck, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        { id: 1, icon: <Search />, title: "Find Your Book", desc: "Search through thousands of titles from local libraries." },
        { id: 2, icon: <ShoppingCart />, title: "Easy Order", desc: "Pay securely via Stripe with your preferred card." },
        { id: 3, icon: <Truck />, title: "Fast Delivery", desc: "Our rider picks it up and brings it to your door in 24h." },
        { id: 4, icon: <CheckCircle />, title: "Enjoy Reading", desc: "Start your adventure and return it when you're done." }
    ];

    const tileColors = ['accent', 'secondary', 'primary', 'accent'];

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <span className="pill secondary">4 Easy Steps</span>
                <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
                <p className="text-[var(--muted)]">Getting your favorite books has never been this simple.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {steps.map((step, idx) => (
                    <div key={step.id} className="clay-card is-static p-6 flex flex-col items-center text-center gap-3">
                        <div className={`icon-tile ${tileColors[idx % tileColors.length]}`}>
                            {React.cloneElement(step.icon, { size: 22, strokeWidth: 2 })}
                        </div>
                        <span className="pill plain text-xs">Step {step.id}</span>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                        <p className="text-[var(--muted)] text-sm leading-relaxed">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HowItWorks;