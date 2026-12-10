import React from 'react';
import { RotateCcw, Clock, CheckCircle, AlertCircle, Package, Truck, DollarSign } from 'lucide-react';
import Container from '../../Components/Container';

const ReturnsPage = () => {
    const returnProcess = [
        {
            step: 1,
            title: "Schedule Return",
            description: "Log into your account and schedule a return pickup",
            icon: <RotateCcw size={24} />,
            details: "Available 24/7 through your dashboard or mobile app"
        },
        {
            step: 2,
            title: "Prepare Books",
            description: "Pack books in original condition with any included materials",
            icon: <Package size={24} />,
            details: "Ensure books are clean and undamaged"
        },
        {
            step: 3,
            title: "Pickup Scheduled",
            description: "Our rider will collect books from your address",
            icon: <Truck size={24} />,
            details: "Free pickup service within Dhaka city"
        },
        {
            step: 4,
            title: "Return Processed",
            description: "Books are inspected and your rental is marked complete",
            icon: <CheckCircle size={24} />,
            details: "Process completed within 24 hours of pickup"
        }
    ];

    const returnPolicies = [
        {
            title: "Return Window",
            description: "Books must be returned by the agreed rental end date",
            icon: <Clock size={24} />,
            details: [
                "Standard rental: 7-30 days depending on book",
                "Extensions available for additional fee",
                "Late returns incur daily charges",
                "Grace period of 2 hours after due time"
            ]
        },
        {
            title: "Book Condition",
            description: "Books should be returned in the same condition as received",
            icon: <Package size={24} />,
            details: [
                "Normal wear and tear is acceptable",
                "No writing, highlighting, or marking",
                "All pages must be intact",
                "Original packaging if provided"
            ]
        },
        {
            title: "Damage Policy",
            description: "Charges apply for damaged or lost books",
            icon: <AlertCircle size={24} />,
            details: [
                "Minor damage: 10-25% of book value",
                "Major damage: 50-75% of book value", 
                "Lost book: 100% replacement cost",
                "Dispute resolution available"
            ]
        },
        {
            title: "Refund Policy",
            description: "Refunds for cancelled orders and service issues",
            icon: <DollarSign size={24} />,
            details: [
                "Full refund if cancelled within 2 hours",
                "Partial refund for early returns",
                "Service fee refund for delivery failures",
                "Processing time: 3-5 business days"
            ]
        }
    ];

    const returnReasons = [
        {
            reason: "Rental Period Complete",
            description: "Normal return at end of rental period",
            fee: "No fee",
            color: "bg-green-500"
        },
        {
            reason: "Early Return",
            description: "Returning before rental period ends",
            fee: "Partial refund available",
            color: "bg-blue-500"
        },
        {
            reason: "Book Defect",
            description: "Book received in poor condition",
            fee: "Full refund + compensation",
            color: "bg-purple-500"
        },
        {
            reason: "Wrong Book",
            description: "Received incorrect book",
            fee: "Free exchange",
            color: "bg-orange-500"
        }
    ];

    const lateReturnFees = [
        { category: "Fiction & Literature", dailyFee: "৳10", maxFee: "৳100" },
        { category: "Academic & Textbooks", dailyFee: "৳20", maxFee: "৳200" },
        { category: "Professional Books", dailyFee: "৳15", maxFee: "৳150" },
        { category: "Children's Books", dailyFee: "৳5", maxFee: "৳50" },
        { category: "Rare & Collectible", dailyFee: "৳50", maxFee: "৳500" }
    ];

    const faqs = [
        {
            question: "Can I return books early?",
            answer: "Yes, you can return books before the rental period ends. Depending on how early you return, you may be eligible for a partial refund of the rental fee."
        },
        {
            question: "What if I lose a book?",
            answer: "If you lose a book, you'll be charged the full replacement cost. We'll help you find the best price for a replacement copy and provide payment options."
        },
        {
            question: "How do I extend my rental period?",
            answer: "You can extend your rental through your account dashboard or by contacting support. Extensions are subject to availability and additional fees."
        },
        {
            question: "What happens if I return a damaged book?",
            answer: "We assess damage on a case-by-case basis. Minor wear is acceptable, but significant damage will incur charges based on the extent of damage and book value."
        }
    ];

    const tileColors = ['mint', 'blue', 'lavender', 'pink'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill pink">Returns & Refunds</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Returns & Refunds</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Easy returns, transparent policies, and hassle-free refunds.
                    </p>
                </div>

                <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {returnProcess.map((step, index) => (
                        <div key={index} className="clay-card is-static p-6 text-center space-y-3">
                            <div className={`icon-tile mx-auto ${tileColors[index % tileColors.length]}`}>
                                {step.icon}
                            </div>
                            <span className="pill plain text-xs">Step {step.step}</span>
                            <h3 className="text-lg font-bold">{step.title}</h3>
                            <p className="text-sm text-[var(--muted)]">{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {returnPolicies.map((policy, index) => (
                        <div key={index} className="clay-card is-static p-6 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className={`icon-tile sm ${tileColors[index % tileColors.length]}`}>
                                    {policy.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">{policy.title}</h3>
                                    <p className="text-xs text-[var(--muted)]">{policy.description}</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {policy.details.map((detail, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm font-semibold">
                                        <CheckCircle size={15} strokeWidth={2} className="text-[var(--primary)] shrink-0" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Late Return Fees</h2>
                        <p className="text-[var(--muted)]">Fee structure for late returns by book category</p>
                    </div>
                    <div className="clay-card is-static overflow-hidden">
                        <div className="clay-table-wrap">
                            <table className="clay-table">
                                <thead>
                                    <tr>
                                        <th>Book Category</th>
                                        <th>Daily Late Fee</th>
                                        <th>Maximum Fee</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lateReturnFees.map((fee, index) => (
                                        <tr key={index}>
                                            <td className="font-bold">{fee.category}</td>
                                            <td><span className="pill pink text-xs">{fee.dailyFee}</span></td>
                                            <td className="font-bold">{fee.maxFee}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="py-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold">Return FAQ</h2>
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

export default ReturnsPage;