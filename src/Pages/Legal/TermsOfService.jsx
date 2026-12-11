import React from 'react';
import { FileText, Scale, Shield, Users } from 'lucide-react';
import Container from '../../Components/Container';

const TermsOfServicePage = () => {
    const lastUpdated = "January 15, 2025";

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill secondary">Legal</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Terms of Service</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Please read these terms carefully before using Book Courier services.
                    </p>
                    <p className="text-xs font-bold text-[var(--muted)]">Last updated: {lastUpdated}</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 py-6">
                    <div className="clay-card is-static p-8 text-center space-y-6">
                        <div className="icon-tile secondary mx-auto">
                            <FileText size={24} strokeWidth={2} />
                        </div>
                        <p className="text-sm text-[var(--muted)] max-w-2xl mx-auto">
                            By using Book Courier, you agree to respect rental deadlines, handle borrowed books with care, and follow our community standards.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm accent mx-auto"><Scale size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">User Rights</h3>
                                <p className="text-xs text-[var(--muted)]">Your rights and protections as a reader</p>
                            </div>
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm primary mx-auto"><Shield size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">Platform Rules</h3>
                                <p className="text-xs text-[var(--muted)]">Guidelines for renting and lending books</p>
                            </div>
                            <div className="soft-card text-center space-y-2">
                                <span className="icon-tile sm secondary mx-auto"><Users size={18} strokeWidth={2} /></span>
                                <h3 className="font-bold">Community Standards</h3>
                                <p className="text-xs text-[var(--muted)]">Expected behavior across our network</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <a href="mailto:legal@bookcourier.com" className="clay-btn sm">
                            Contact Legal Team
                        </a>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default TermsOfServicePage;