import React from 'react';
import { Truck, Clock, MapPin, Package, Shield, CheckCircle } from 'lucide-react';
import Container from '../../Components/Container';

const ShippingPage = () => {
    const deliveryZones = [
        {
            zone: "Zone A - Central Dhaka",
            areas: ["Dhanmondi", "Gulshan", "Banani", "Uttara", "Mohammadpur", "Farmgate", "Shahbagh", "New Market"],
            deliveryTime: "12-18 hours",
            standardFee: "Free",
            expressFee: "৳50",
            color: "bg-green-500"
        },
        {
            zone: "Zone B - Extended Areas", 
            areas: ["Mirpur", "Bashundhara", "Badda", "Rampura", "Tejgaon", "Wari", "Motijheel", "Elephant Road"],
            deliveryTime: "18-24 hours",
            standardFee: "৳30",
            expressFee: "৳70",
            color: "bg-blue-500"
        },
        {
            zone: "Zone C - Outer Areas",
            areas: ["Savar", "Keraniganj", "Narayanganj", "Gazipur", "Tongi", "Demra", "Matuail", "Postogola"],
            deliveryTime: "24-48 hours", 
            standardFee: "৳50",
            expressFee: "৳100",
            color: "bg-orange-500"
        }
    ];

    const deliveryOptions = [
        {
            name: "Standard Delivery",
            icon: <Truck size={32} />,
            description: "Regular delivery within promised timeframe",
            features: [
                "Delivery within zone timeframe",
                "SMS and email notifications",
                "Real-time tracking",
                "Contactless delivery available"
            ],
            color: "bg-blue-500"
        },
        {
            name: "Express Delivery",
            icon: <Clock size={32} />,
            description: "Faster delivery for urgent book needs",
            features: [
                "50% faster than standard",
                "Priority handling",
                "Dedicated express riders",
                "Same-day delivery in Zone A"
            ],
            color: "bg-red-500"
        },
        {
            name: "Scheduled Delivery",
            icon: <Package size={32} />,
            description: "Choose your preferred delivery time slot",
            features: [
                "Morning (9 AM - 1 PM)",
                "Afternoon (1 PM - 6 PM)", 
                "Evening (6 PM - 9 PM)",
                "Weekend delivery available"
            ],
            color: "bg-purple-500"
        }
    ];

    const deliveryProcess = [
        {
            step: 1,
            title: "Order Confirmation",
            description: "Your order is confirmed and sent to the librarian",
            icon: <CheckCircle size={24} />
        },
        {
            step: 2,
            title: "Book Pickup",
            description: "Our rider collects the book from the librarian",
            icon: <Package size={24} />
        },
        {
            step: 3,
            title: "In Transit",
            description: "Book is on its way to your delivery address",
            icon: <Truck size={24} />
        },
        {
            step: 4,
            title: "Delivered",
            description: "Book is delivered to your specified address",
            icon: <MapPin size={24} />
        }
    ];

    const policies = [
        {
            title: "Delivery Guarantee",
            description: "We guarantee delivery within the promised timeframe or provide a full refund of delivery charges.",
            icon: <Shield size={24} />
        },
        {
            title: "Safe Handling",
            description: "All books are carefully packaged and handled to ensure they reach you in perfect condition.",
            icon: <Package size={24} />
        },
        {
            title: "Flexible Scheduling",
            description: "Choose from multiple delivery time slots that work with your schedule.",
            icon: <Clock size={24} />
        },
        {
            title: "Real-time Updates",
            description: "Get SMS and email notifications at every step of the delivery process.",
            icon: <CheckCircle size={24} />
        }
    ];

    const tileColors = ['blue', 'pink', 'lavender', 'mint'];
    const zoneBgs = ['var(--mint)', 'var(--blue)', 'var(--pink)'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill blue">Courier Info</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Shipping & Delivery</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Fast, reliable book delivery across Dhaka city. Learn about our zones and timing.
                    </p>
                </div>

                <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {deliveryOptions.map((option, index) => (
                        <div key={index} className="clay-card is-static p-6 space-y-4">
                            <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                {React.cloneElement(option.icon, { size: 22, strokeWidth: 2 })}
                            </div>
                            <h3 className="text-xl font-bold">{option.name}</h3>
                            <p className="text-sm text-[var(--muted)]">{option.description}</p>
                            <ul className="space-y-1.5">
                                {option.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-xs font-bold">
                                        <CheckCircle size={14} strokeWidth={2} className="text-[var(--primary)] shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Delivery Zones & Pricing</h2>
                        <p className="text-[var(--muted)]">Transparent pricing based on your location</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {deliveryZones.map((zone, index) => (
                            <div key={index} className="clay-card is-static overflow-hidden">
                                <div className="p-5 border-b-2 border-[var(--text)]" style={{ background: zoneBgs[index % zoneBgs.length] }}>
                                    <h3 className="text-lg font-bold mb-1">{zone.zone}</h3>
                                    <div className="flex items-center gap-1.5 text-xs font-bold">
                                        <Clock size={14} strokeWidth={2} />
                                        <span>{zone.deliveryTime}</span>
                                    </div>
                                </div>
                                <div className="p-5 space-y-4">
                                    <div className="grid grid-cols-2 gap-3 text-center">
                                        <div className="soft-card !p-3">
                                            <p className="text-xs text-[var(--muted)]">Standard</p>
                                            <p className="font-title font-bold text-lg">{zone.standardFee}</p>
                                        </div>
                                        <div className="soft-card !p-3">
                                            <p className="text-xs text-[var(--muted)]">Express</p>
                                            <p className="font-title font-bold text-lg">{zone.expressFee}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {zone.areas.map((area, idx) => (
                                            <span key={idx} className="pill plain text-[11px] !py-0.5 !px-2.5">{area}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {deliveryProcess.map((step, index) => (
                        <div key={index} className="soft-card text-center flex flex-col items-center gap-3">
                            <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                {step.icon}
                            </div>
                            <span className="pill plain text-xs">Step {step.step}</span>
                            <h3 className="text-lg font-bold">{step.title}</h3>
                            <p className="text-sm text-[var(--muted)]">{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {policies.map((policy, index) => (
                        <div key={index} className="clay-card is-static p-6 flex gap-4 items-start">
                            <div className={`icon-tile sm ${tileColors[index % tileColors.length]}`}>
                                {policy.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-1">{policy.title}</h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">{policy.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
};

export default ShippingPage;