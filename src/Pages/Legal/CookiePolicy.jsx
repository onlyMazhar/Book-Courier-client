import React from 'react';
import { Cookie, Settings, Eye, Shield } from 'lucide-react';
import Container from '../../Components/Container';

const CookiePolicyPage = () => {
    const lastUpdated = "January 15, 2025";

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill secondary">Legal</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Cookie Policy</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Learn how we use cookies and similar technologies on Book Courier.
                    </p>
                    <p className="text-xs font-bold text-[var(--muted)]">Last updated: {lastUpdated}</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 py-6">
                    <div className="clay-card is-static p-8 text-center space-y-6">
                        <div className="icon-tile accent mx-auto">
                            <Cookie size={24} strokeWidth={2} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm secondary mx-auto"><Settings size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">Cookie Types</h3>
                                <p className="text-xs text-[var(--muted)]">Essential, functional, and analytics cookies</p>
                            </div>
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm accent mx-auto"><Eye size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">Your Choices</h3>
                                <p className="text-xs text-[var(--muted)]">Manage cookie preferences anytime</p>
                            </div>
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm primary mx-auto"><Shield size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">Privacy Protection</h3>
                                <p className="text-xs text-[var(--muted)]">How we keep your data secure</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="clay-card is-static p-6 space-y-2">
                            <h3 className="text-lg font-bold">Essential Cookies</h3>
                            <p className="text-sm text-[var(--muted)]">Required for basic website functionality including authentication and security.</p>
                            <span className="pill plain text-xs">Always active</span>
                        </div>
                        <div className="clay-card is-static p-6 space-y-2">
                            <h3 className="text-lg font-bold">Analytics Cookies</h3>
                            <p className="text-sm text-[var(--muted)]">Help us understand how visitors interact with Book Courier to improve the experience.</p>
                            <span className="pill secondary text-xs">Optional</span>
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <a href="mailto:privacy@bookcourier.com" className="clay-btn sm">
                            Contact Privacy Team
                        </a>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default CookiePolicyPage;