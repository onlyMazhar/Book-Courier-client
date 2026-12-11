import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "How does Book Courier work?",
            answer: "Book Courier connects you with local libraries and librarians across Dhaka. Simply browse our collection, place an order, and we'll deliver your chosen books to your doorstep within 24 hours. You can keep the books for the agreed rental period and return them when done."
        },
        {
            question: "What are the delivery charges?",
            answer: "Delivery is free for orders above ৳500 within Dhaka city. For orders below ৳500, we charge a flat delivery fee of ৳50. We offer same-day delivery for most areas and next-day delivery for remote locations."
        },
        {
            question: "How long can I keep the books?",
            answer: "The rental period varies by book and librarian, typically ranging from 7 to 30 days. You can see the available rental periods when browsing books. Extensions are possible for an additional fee, subject to availability."
        },
        {
            question: "What if a book gets damaged?",
            answer: "We understand accidents happen. Minor wear and tear is acceptable. For significant damage, you'll be charged a replacement fee based on the book's condition and value. We recommend handling books with care and keeping them in a safe place."
        },
        {
            question: "Can I become a librarian on the platform?",
            answer: "Absolutely! If you have a collection of books you'd like to share, you can register as a librarian. We'll verify your books, help you set rental prices, and handle all the logistics. It's a great way to earn money from your personal library."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit and debit cards through Stripe, mobile banking (bKash, Nagad, Rocket), and cash on delivery. All online payments are secured with bank-level encryption for your safety."
        },
        {
            question: "Do you deliver outside Dhaka?",
            answer: "Currently, we only deliver within Dhaka city and its surrounding areas. We're working on expanding to other major cities in Bangladesh. Subscribe to our newsletter to be notified when we launch in your area."
        },
        {
            question: "What if the book I want isn't available?",
            answer: "Use our book request feature! Tell us the title and author, and we'll search our network of librarians to find it for you. We'll notify you within 48 hours if we can source the book and arrange delivery."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
                <span className="pill accent">
                    <HelpCircle size={14} strokeWidth={2} />
                    Got Questions?
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Frequently Asked Questions
                </h2>
                <p className="text-[var(--muted)]">
                    Answers to common questions about delivery, rental periods, and librarians.
                </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="clay-card is-static overflow-hidden">
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[var(--page)] transition-colors cursor-pointer"
                        >
                            <h3 className="text-base sm:text-lg font-bold">
                                {faq.question}
                            </h3>
                            <ChevronDown
                                size={20}
                                strokeWidth={2}
                                className={`shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {openIndex === index && (
                            <div className="px-5 pb-5 border-t-2 border-[var(--border-subtle)] pt-4">
                                <p className="text-[var(--muted)] text-sm leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;