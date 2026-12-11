import React from 'react';
import { 
    Facebook, 
    Twitter, 
    Instagram, 
    Linkedin, 
    Mail, 
    MapPin, 
    Phone, 
    Send,
    BookOpen,
    Users,
    Truck,
    Shield,
    ArrowUp
} from 'lucide-react';
import Container from './Container';
import Logo from './Logo';
import { Link } from 'react-router';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { 
            icon: <Facebook size={18} strokeWidth={2} />, 
            href: "https://facebook.com/bookcourier", 
            label: "Facebook",
            bg: "var(--tint-secondary)"
        },
        { 
            icon: <Twitter size={18} strokeWidth={2} />, 
            href: "https://twitter.com/bookcourier", 
            label: "Twitter",
            bg: "var(--tint-primary)"
        },
        { 
            icon: <Instagram size={18} strokeWidth={2} />, 
            href: "https://instagram.com/bookcourier", 
            label: "Instagram",
            bg: "var(--tint-accent)"
        },
        { 
            icon: <Linkedin size={18} strokeWidth={2} />, 
            href: "https://linkedin.com/company/bookcourier", 
            label: "LinkedIn",
            bg: "var(--tint-secondary)"
        }
    ];

    const quickLinks = [
        { to: '/books', label: 'Browse Books' },
        { to: '/how-it-works', label: 'How It Works' },
        { to: '/coverage', label: 'Delivery Areas' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/become-librarian', label: 'Become a Librarian' }
    ];

    const supportLinks = [
        { to: '/help', label: 'Help Center' },
        { to: '/contact', label: 'Contact Us' },
        { to: '/faq', label: 'FAQ' },
        { to: '/shipping', label: 'Shipping Info' },
        { to: '/returns', label: 'Returns & Refunds' }
    ];

    const legalLinks = [
        { to: '/privacy-policy', label: 'Privacy Policy' },
        { to: '/terms-of-service', label: 'Terms of Service' },
        { to: '/cookie-policy', label: 'Cookie Policy' },
        { to: '/refund-policy', label: 'Refund Policy' }
    ];

    const features = [
        { icon: <BookOpen size={20} />, text: "50,000+ Books Available" },
        { icon: <Users size={20} />, text: "500+ Trusted Librarians" },
        { icon: <Truck size={20} />, text: "24-Hour Delivery" },
        { icon: <Shield size={20} />, text: "Secure Payments" }
    ];

    return (
        <footer className="bg-[var(--bg)] text-[var(--text)] border-t-[3px] border-[var(--line)]">
            {/* Main Footer Content */}
            <div className="py-14">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {/* Company Info */}
                        <div className="lg:col-span-1 space-y-5">
                            <Logo />
                            <p className="text-[var(--muted)] text-sm leading-relaxed">
                                Connecting readers with local libraries across Dhaka. 
                                Fast delivery, secure payments, and a community of book lovers.
                            </p>
                            
                            {/* Contact Info */}
                            <div className="space-y-2.5 text-sm font-semibold">
                                <div className="flex items-center gap-2.5">
                                    <MapPin size={16} strokeWidth={2} className="shrink-0" />
                                    <span>Sector 7, Uttara, Dhaka 1230, Bangladesh</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Phone size={16} strokeWidth={2} className="shrink-0" />
                                    <a href="tel:+8801234567890" className="hover:underline">
                                        +880 1234 567890
                                    </a>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Mail size={16} strokeWidth={2} className="shrink-0" />
                                    <a href="mailto:support@bookcourier.com" className="hover:underline">
                                        support@bookcourier.com
                                    </a>
                                </div>
                            </div>

                            {/* Social Tiles */}
                            <div className="flex gap-2.5">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="icon-tile sm hover:translate-y-0.5 transition-transform"
                                        style={{ background: social.bg }}
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                            <ul className="space-y-2.5">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            to={link.to} 
                                            className="text-[var(--muted)] hover:text-[var(--text)] font-semibold text-sm transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Support</h3>
                            <ul className="space-y-2.5">
                                {supportLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            to={link.to} 
                                            className="text-[var(--muted)] hover:text-[var(--text)] font-semibold text-sm transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal & Updates */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Stay Updated</h3>
                            <p className="text-[var(--muted)] text-sm mb-4 leading-relaxed">
                                Subscribe for book recommendations, exclusive offers, and updates.
                            </p>
                            
                            <form className="mb-5 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                                <input 
                                    type="email" 
                                    placeholder="Enter your email"
                                    className="clay-input flex-1 text-sm"
                                    required
                                />
                                <button 
                                    type="submit"
                                    className="clay-btn sm shrink-0"
                                    aria-label="Subscribe to newsletter"
                                >
                                    <Send size={16} strokeWidth={2} />
                                </button>
                            </form>

                            <ul className="space-y-2">
                                {legalLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            to={link.to} 
                                            className="text-[var(--muted)] hover:text-[var(--text)] font-semibold text-xs transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Bottom Bar */}
            <div className="py-5 border-t-2 border-[var(--border-subtle)] bg-[var(--page)]">
                <Container>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-[var(--muted)] font-semibold">
                        <div>
                            © {currentYear} Book Courier. All rights reserved.
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs">
                            {features.map((feature, index) => (
                                <span key={index} className="inline-flex items-center gap-1.5 text-[var(--text)]">
                                    {feature.icon}
                                    <span>{feature.text}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="clay-btn secondary sm !p-0 w-11 h-11 fixed bottom-6 right-6 z-40"
                aria-label="Back to top"
            >
                <ArrowUp size={20} strokeWidth={2} />
            </button>
        </footer>
    );
};

export default Footer;