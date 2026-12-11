import React from 'react';
import { DollarSign, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Container from '../../Components/Container';

const RefundPolicyPage = () => {
    const lastUpdated = "January 15, 2025";

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill primary">Legal</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Refund Policy</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Understand our refund policy for book rentals, delivery fees, and services.
                    </p>
                    <p className="text-xs font-bold text-[var(--muted)]">Last updated: {lastUpdated}</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="soft-card text-center space-y-2">
                            <span className="icon-tile sm secondary mx-auto"><Clock size={18} strokeWidth={2} /></span>
                            <h3 className="font-bold">Refund Timeline</h3>
                            <p className="text-xs text-[var(--muted)]">Processed within 3–5 business days</p>
                        </div>
                        <div className="soft-card text-center space-y-2">
                            <span className="icon-tile sm primary mx-auto"><CheckCircle size={18} strokeWidth={2} /></span>
                            <h3 className="font-bold">Eligible Scenarios</h3>
                            <p className="text-xs text-[var(--muted)]">Clear guidelines for full & partial refunds</p>
                        </div>
                        <div className="soft-card text-center space-y-2">
                            <span className="icon-tile sm accent mx-auto"><AlertCircle size={18} strokeWidth={2} /></span>
                            <h3 className="font-bold">Refund Process</h3>
                            <p className="text-xs text-[var(--muted)]">Request easily via support or billing email</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="clay-card is-static p-6 space-y-3">
                            <h3 className="text-lg font-bold">Full Refunds Available</h3>
                            <ul className="space-y-2 text-sm text-[var(--muted)]">
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Order cancelled within 2 hours</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Book not delivered as promised</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Wrong book delivered</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Book condition not as described</li>
                            </ul>
                        </div>

                        <div className="clay-card is-static p-6 space-y-3">
                            <h3 className="text-lg font-bold">Partial Refunds Available</h3>
                            <ul className="space-y-2 text-sm text-[var(--muted)]">
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Early return of books</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Service interruptions</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Delivery delays beyond promised time</li>
                                <li className="flex items-center gap-2"><CheckCircle size={15} className="text-[var(--primary)]" /> Subscription downgrades</li>
                            </ul>
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <a href="mailto:billing@bookcourier.com" className="clay-btn sm">
                            Request Refund
                        </a>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default RefundPolicyPage;