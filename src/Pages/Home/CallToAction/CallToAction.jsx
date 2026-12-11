import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

const CallToAction = () => {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="clay-card is-static p-8 sm:p-12 text-center space-y-6">
                <div className="icon-tile primary mx-auto">
                    <BookOpen size={24} strokeWidth={2} />
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold">
                    Ready to Start Your <span className="text-[var(--primary)]">Reading</span> Journey?
                </h2>

                <p className="text-[var(--muted)] text-base sm:text-lg max-w-xl mx-auto">
                    Browse books from local libraries across Dhaka or join as a librarian to share your personal collection.
                </p>

                <div className="flex flex-wrap justify-center gap-4 pt-2">
                    <Link to="/books" className="clay-btn">
                        Browse Books
                        <ArrowRight size={18} strokeWidth={2} />
                    </Link>
                    <Link to="/register" className="clay-btn secondary">
                        Join as Librarian
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CallToAction;