import React from 'react';
import { MapPin, Clock, Truck, CheckCircle } from 'lucide-react';
import Container from '../../Components/Container';
import CoverageMap from '../Home/Coverage/CoverageMap';

const CoveragePage = () => {
    const deliveryZones = [
        {
            zone: "Zone A - Central Dhaka",
            areas: ["Dhanmondi", "Gulshan", "Banani", "Uttara", "Mohammadpur", "Farmgate"],
            deliveryTime: "12-18 hours",
            fee: "Free delivery",
            color: "bg-green-500"
        },
        {
            zone: "Zone B - Extended Areas",
            areas: ["Mirpur", "Bashundhara", "Badda", "Rampura", "Tejgaon", "Wari"],
            deliveryTime: "18-24 hours",
            fee: "৳30 delivery fee",
            color: "bg-blue-500"
        },
        {
            zone: "Zone C - Outer Areas",
            areas: ["Savar", "Keraniganj", "Narayanganj", "Gazipur", "Tongi", "Demra"],
            deliveryTime: "24-48 hours",
            fee: "৳50 delivery fee",
            color: "bg-orange-500"
        }
    ];

    const stats = [
        { number: "75+", label: "Delivery Points", icon: <MapPin size={24} /> },
        { number: "18hrs", label: "Average Delivery", icon: <Clock size={24} /> },
        { number: "99.8%", label: "Success Rate", icon: <CheckCircle size={24} /> },
        { number: "100+", label: "Active Riders", icon: <Truck size={24} /> }
    ];

    const faqs = [
        {
            question: "Do you deliver outside Dhaka?",
            answer: "Currently, we only deliver within Dhaka city and its immediate surrounding areas. We're working on expanding to other major cities in Bangladesh."
        },
        {
            question: "What are your delivery hours?",
            answer: "We deliver 7 days a week from 9 AM to 9 PM. Emergency deliveries can be arranged for medical or academic books with additional charges."
        },
        {
            question: "How do I know if my area is covered?",
            answer: "Check our interactive map above or enter your postal code during checkout. If your area isn't covered, you'll be notified before payment."
        },
        {
            question: "Can I schedule a specific delivery time?",
            answer: "Yes! You can choose from available time slots during checkout. We offer morning (9 AM - 1 PM), afternoon (1 PM - 6 PM), and evening (6 PM - 9 PM) slots."
        }
    ];

    const tileColors = ['pink', 'blue', 'lavender', 'mint'];
    const zoneBgs = ['var(--mint)', 'var(--blue)', 'var(--pink)'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill mint">Dhaka Delivery</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Delivery Coverage</h1>
                    <p className="text-lg text-[var(--muted)]">
                        We deliver books across Dhaka city with fast, reliable service. Check our delivery zones below.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="clay-card is-static p-5 text-center space-y-2">
                            <div className={`icon-tile mx-auto ${tileColors[index % tileColors.length]}`}>
                                {stat.icon}
                            </div>
                            <h3 className="font-title text-2xl font-bold">{stat.number}</h3>
                            <p className="text-xs font-bold text-[var(--muted)]">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="mb-14">
                    <CoverageMap />
                </div>

                <div className="py-10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-2">Delivery Zones & Timing</h2>
                        <p className="text-[var(--muted)]">Transparent delivery times and fees across Dhaka</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                                    <span className="pill plain text-xs">{zone.fee}</span>
                                    <div>
                                        <p className="font-bold text-xs uppercase text-[var(--muted)] mb-2">Covered Areas</p>
                                        <div className="flex flex-wrap gap-2">
                                            {zone.areas.map((area, idx) => (
                                                <span key={idx} className="pill lavender text-xs !py-0.5 !px-2.5">
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold">Delivery FAQ</h2>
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

export default CoveragePage;