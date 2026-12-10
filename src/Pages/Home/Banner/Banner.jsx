import React from 'react';
import { BookOpen, Truck, Sparkles, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router';

const Banner = () => {
    const heroStats = [
        { value: '24h', label: 'Dhaka Delivery' },
        { value: '75+', label: 'Coverage Hubs' },
        { value: '7–30d', label: 'Flexible Rental' }
    ];

    const trackingSteps = [
        { label: 'Order Confirmed', pct: 100 },
        { label: 'Library Pickup & Pack', pct: 80 },
        { label: 'Doorstep Delivery', pct: 60 }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Hero copy, CTAs and 3 stats */}
            <div className="lg:col-span-7 space-y-6">
                <span className="pill">
                    <Sparkles size={15} strokeWidth={2} />
                    Dhaka Book Delivery Network
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                    Borrow local library <span className="text-[var(--primary)]">books</span> at your door
                </h1>

                <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
                    Browse curated books from trusted local librarians across Dhaka, rent affordably, and get doorstep courier delivery within 24 hours.
                </p>

                <div className="flex flex-wrap gap-4 pt-1">
                    <Link to="/books" className="clay-btn">
                        Browse Books
                        <ArrowRight size={18} strokeWidth={2} />
                    </Link>
                    <Link to="/coverage" className="clay-btn secondary">
                        Check Coverage
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
                    {heroStats.map((stat, idx) => (
                        <div key={idx} className="soft-card !p-4 text-center">
                            <p className="font-title text-2xl sm:text-3xl font-bold">{stat.value}</p>
                            <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Progress tracking demo card with small floating icon tiles */}
            <div className="lg:col-span-5 relative">
                <div className="clay-card is-static p-6 sm:p-8 space-y-5 relative">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="icon-tile mint">
                                <Truck size={22} strokeWidth={2} />
                            </span>
                            <div>
                                <h3 className="text-lg font-bold">Live Courier Tracker</h3>
                                <p className="text-xs text-[var(--muted)] font-semibold">Sample delivery preview</p>
                            </div>
                        </div>
                        <span className="pill blue text-xs">In Transit</span>
                    </div>

                    <div className="space-y-4">
                        {trackingSteps.map((step, i) => (
                            <div key={i} className="space-y-1.5">
                                <div className="flex justify-between text-sm font-bold">
                                    <span>{step.label}</span>
                                    <span className="text-[var(--muted)]">{step.pct}%</span>
                                </div>
                                <div className="progress">
                                    <span style={{ width: `${step.pct}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 text-sm font-bold">
                        <span className="inline-flex items-center gap-2">
                            <span className="icon-tile sm" style={{ background: 'var(--pink)' }}>
                                <BookOpen size={16} strokeWidth={2} />
                            </span>
                            Same-day Dhaka courier
                        </span>
                        <span className="icon-tile sm" style={{ background: 'var(--lavender)' }}>
                            <Clock size={16} strokeWidth={2} />
                        </span>
                    </div>
                </div>

                {/* Small floating icon tiles */}
                <div className="hidden sm:grid icon-tile star absolute -top-4 -right-3" aria-hidden="true">
                    <CheckCircle2 size={22} strokeWidth={2} />
                </div>
                <div className="hidden sm:grid icon-tile blue absolute -bottom-4 -left-3" aria-hidden="true">
                    <BookOpen size={22} strokeWidth={2} />
                </div>
            </div>
        </div>
    );
};

export default Banner;