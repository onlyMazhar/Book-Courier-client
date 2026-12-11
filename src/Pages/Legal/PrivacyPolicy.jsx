import React from 'react';
import { Shield, Eye, Lock, Users, Database, Globe } from 'lucide-react';
import Container from '../../Components/Container';

const PrivacyPolicyPage = () => {
    const lastUpdated = "January 15, 2025";

    const sections = [
        {
            title: "Information We Collect",
            icon: <Database size={24} />,
            content: [
                {
                    subtitle: "Personal Information",
                    details: [
                        "Name, email address, and phone number when you create an account",
                        "Delivery address and payment information for order processing",
                        "Profile information including reading preferences and interests",
                        "Communication history with our support team"
                    ]
                },
                {
                    subtitle: "Usage Information",
                    details: [
                        "Books you browse, search for, and rent",
                        "Device information including IP address, browser type, and operating system",
                        "Location data for delivery purposes (with your consent)",
                        "Cookies and similar tracking technologies for website functionality"
                    ]
                },
                {
                    subtitle: "Transaction Information",
                    details: [
                        "Order history, rental periods, and return dates",
                        "Payment method details (securely processed by Stripe)",
                        "Delivery tracking and confirmation data",
                        "Reviews and ratings you provide"
                    ]
                }
            ]
        },
        {
            title: "How We Use Your Information",
            icon: <Eye size={24} />,
            content: [
                {
                    subtitle: "Service Provision",
                    details: [
                        "Process and fulfill your book rental orders",
                        "Coordinate delivery and pickup services",
                        "Provide customer support and resolve issues",
                        "Send order confirmations and delivery updates"
                    ]
                },
                {
                    subtitle: "Personalization",
                    details: [
                        "Recommend books based on your reading history and preferences",
                        "Customize your browsing experience",
                        "Send personalized newsletters and offers (with your consent)",
                        "Improve our book collection based on user demand"
                    ]
                },
                {
                    subtitle: "Business Operations",
                    details: [
                        "Analyze usage patterns to improve our services",
                        "Prevent fraud and ensure platform security",
                        "Comply with legal obligations and resolve disputes",
                        "Communicate important service updates and policy changes"
                    ]
                }
            ]
        },
        {
            title: "Information Sharing",
            icon: <Users size={24} />,
            content: [
                {
                    subtitle: "Service Providers",
                    details: [
                        "Payment processors (Stripe) for secure transaction handling",
                        "Delivery partners for book pickup and delivery services",
                        "Cloud storage providers for data hosting and backup",
                        "Analytics services to understand user behavior (anonymized data)"
                    ]
                },
                {
                    subtitle: "Librarians",
                    details: [
                        "Your name and delivery address for order fulfillment",
                        "Contact information for coordination purposes",
                        "Order details including book titles and rental periods",
                        "Return status and condition reports"
                    ]
                },
                {
                    subtitle: "Legal Requirements",
                    details: [
                        "Government authorities when required by law",
                        "Law enforcement for fraud prevention and investigation",
                        "Legal proceedings to protect our rights and interests",
                        "Regulatory compliance in the book rental industry"
                    ]
                }
            ]
        },
        {
            title: "Data Security",
            icon: <Lock size={24} />,
            content: [
                {
                    subtitle: "Technical Safeguards",
                    details: [
                        "SSL encryption for all data transmission",
                        "Secure servers with regular security updates",
                        "Access controls and authentication systems",
                        "Regular security audits and vulnerability assessments"
                    ]
                },
                {
                    subtitle: "Operational Security",
                    details: [
                        "Employee training on data protection practices",
                        "Limited access to personal information on a need-to-know basis",
                        "Regular backup and disaster recovery procedures",
                        "Incident response plan for potential data breaches"
                    ]
                },
                {
                    subtitle: "Payment Security",
                    details: [
                        "PCI DSS compliant payment processing through Stripe",
                        "No storage of complete credit card information",
                        "Tokenization of payment methods for recurring transactions",
                        "Fraud detection and prevention systems"
                    ]
                }
            ]
        },
        {
            title: "Your Rights",
            icon: <Shield size={24} />,
            content: [
                {
                    subtitle: "Access and Control",
                    details: [
                        "View and update your personal information in your account settings",
                        "Download a copy of your data in a portable format",
                        "Delete your account and associated data (subject to legal requirements)",
                        "Opt-out of marketing communications at any time"
                    ]
                },
                {
                    subtitle: "Privacy Choices",
                    details: [
                        "Control cookie preferences through browser settings",
                        "Manage email notification preferences in your account",
                        "Choose whether to share reading preferences for recommendations",
                        "Limit location data collection for delivery services"
                    ]
                },
                {
                    subtitle: "Data Portability",
                    details: [
                        "Export your reading history and preferences",
                        "Transfer your data to another service (where technically feasible)",
                        "Receive your data in commonly used formats",
                        "Request correction of inaccurate personal information"
                    ]
                }
            ]
        },
        {
            title: "International Transfers",
            icon: <Globe size={24} />,
            content: [
                {
                    subtitle: "Data Location",
                    details: [
                        "Primary data storage in secure facilities within Bangladesh",
                        "Some service providers may process data internationally",
                        "All international transfers comply with applicable data protection laws",
                        "Appropriate safeguards in place for cross-border data transfers"
                    ]
                },
                {
                    subtitle: "Third-Party Services",
                    details: [
                        "Stripe (payment processing) - operates globally with strong privacy protections",
                        "Cloud storage providers with data centers in secure jurisdictions",
                        "Analytics services that anonymize data before international transfer",
                        "Email service providers for transactional and marketing communications"
                    ]
                }
            ]
        }
    ];

    const contactInfo = {
        email: "privacy@bookcourier.com",
        phone: "+880 1234 567890",
        address: "House 123, Road 456, Sector 7, Uttara, Dhaka 1230, Bangladesh"
    };

    const tileColors = ['secondary', 'primary', 'accent', 'secondary', 'primary', 'accent'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill secondary">Legal</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
                    <p className="text-lg text-[var(--muted)]">
                        How we collect, use, and protect your personal information.
                    </p>
                    <p className="text-xs font-bold text-[var(--muted)]">Last updated: {lastUpdated}</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 py-6">
                    <div className="clay-card is-static p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-bold">Introduction</h2>
                        <p className="text-sm text-[var(--muted)] leading-relaxed">
                            Book Courier ("we," "our," or "us") is committed to protecting your privacy and ensuring the security of your personal information when you use our book rental and delivery service.
                        </p>
                    </div>

                    {sections.map((section, index) => (
                        <div key={index} className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className={`icon-tile sm ${tileColors[index % tileColors.length]}`}>
                                    {section.icon}
                                </div>
                                <h2 className="text-2xl font-bold">{section.title}</h2>
                            </div>
                            <div className="space-y-4">
                                {section.content.map((subsection, idx) => (
                                    <div key={idx} className="clay-card is-static p-6 space-y-3">
                                        <h3 className="text-lg font-bold">{subsection.subtitle}</h3>
                                        <ul className="space-y-2">
                                            {subsection.details.map((detail, detailIdx) => (
                                                <li key={detailIdx} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                                                    <span className="w-2 h-2 rounded-full bg-[var(--primary)] border border-[var(--line)] mt-1.5 shrink-0" />
                                                    <span>{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="clay-card is-static p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-bold">Contact Us About Privacy</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="soft-card !p-4 text-center space-y-1">
                                <h3 className="font-bold">Privacy Officer</h3>
                                <p className="text-xs text-[var(--muted)]">{contactInfo.email}</p>
                            </div>
                            <div className="soft-card !p-4 text-center space-y-1">
                                <h3 className="font-bold">Support Team</h3>
                                <p className="text-xs text-[var(--muted)]">{contactInfo.phone}</p>
                            </div>
                            <div className="soft-card !p-4 text-center space-y-1">
                                <h3 className="font-bold">Mailing Address</h3>
                                <p className="text-xs text-[var(--muted)]">{contactInfo.address}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default PrivacyPolicyPage;