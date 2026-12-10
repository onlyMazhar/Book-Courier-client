import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import Container from '../../Components/Container';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const ContactPage = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log("Contact form data:", data);
        toast.success("Message sent successfully! We'll get back to you within 24 hours.");
        reset();
    };

    const contactInfo = [
        {
            icon: <MapPin size={24} />,
            title: "Visit Our Office",
            details: [
                "House 123, Road 456",
                "Sector 7, Uttara",
                "Dhaka 1230, Bangladesh"
            ],
            action: "Get Directions",
            color: "bg-blue-500"
        },
        {
            icon: <Phone size={24} />,
            title: "Call Us",
            details: [
                "Main: +880 1234 567890",
                "Support: +880 1234 567891",
                "Emergency: +880 1234 567892"
            ],
            action: "Call Now",
            color: "bg-green-500"
        },
        {
            icon: <Mail size={24} />,
            title: "Email Us",
            details: [
                "General: info@bookcourier.com",
                "Support: support@bookcourier.com",
                "Business: business@bookcourier.com"
            ],
            action: "Send Email",
            color: "bg-purple-500"
        },
        {
            icon: <Clock size={24} />,
            title: "Business Hours",
            details: [
                "Monday - Friday: 9 AM - 9 PM",
                "Saturday: 10 AM - 8 PM",
                "Sunday: 10 AM - 6 PM"
            ],
            action: "View Schedule",
            color: "bg-orange-500"
        }
    ];

    const departments = [
        { value: "general", label: "General Inquiry" },
        { value: "support", label: "Customer Support" },
        { value: "technical", label: "Technical Issue" },
        { value: "billing", label: "Billing & Payment" },
        { value: "partnership", label: "Partnership" },
        { value: "feedback", label: "Feedback & Suggestions" }
    ];

    const faqs = [
        {
            question: "How quickly do you respond to messages?",
            answer: "We typically respond to all messages within 24 hours during business days. For urgent matters, please call our support line."
        },
        {
            question: "Can I visit your office in person?",
            answer: "Yes! Our office is open during business hours. We recommend calling ahead to ensure someone is available to assist you."
        },
        {
            question: "Do you provide support in Bengali?",
            answer: "Absolutely! Our support team is fluent in both Bengali and English. Feel free to contact us in your preferred language."
        }
    ];

    const tileColors = ['blue', 'mint', 'lavender', 'pink'];

    return (
        <div className="py-12">
            <Container>
                <div className="text-center max-w-3xl mx-auto py-8 space-y-3">
                    <span className="pill blue">Support</span>
                    <h1 className="text-4xl md:text-5xl font-bold">Get in Touch</h1>
                    <p className="text-lg text-[var(--muted)]">
                        Have questions, feedback, or need support? Reach out through any channel below.
                    </p>
                </div>

                <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactInfo.map((info, index) => (
                        <div key={index} className="clay-card is-static p-6 text-center flex flex-col items-center gap-3">
                            <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                                {info.icon}
                            </div>
                            <h3 className="text-lg font-bold">{info.title}</h3>
                            <div className="space-y-1 text-xs text-[var(--muted)] flex-1">
                                {info.details.map((detail, idx) => (
                                    <p key={idx}>{detail}</p>
                                ))}
                            </div>
                            <button className="clay-btn plain sm w-full mt-2">{info.action}</button>
                        </div>
                    ))}
                </div>

                <div className="py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                    <div className="clay-card is-static p-6 sm:p-8">
                        <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                        <p className="text-sm text-[var(--muted)] mb-6">
                            Fill out the form below and we'll get back to you as soon as possible.
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold mb-1.5">First Name *</label>
                                    <input
                                        {...register("firstName", { required: "First name is required" })}
                                        type="text"
                                        className="clay-input"
                                        placeholder="John"
                                    />
                                    {errors.firstName && <p className="text-red-600 text-xs font-bold mt-1">{errors.firstName.message}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1.5">Last Name *</label>
                                    <input
                                        {...register("lastName", { required: "Last name is required" })}
                                        type="text"
                                        className="clay-input"
                                        placeholder="Doe"
                                    />
                                    {errors.lastName && <p className="text-red-600 text-xs font-bold mt-1">{errors.lastName.message}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Email Address *</label>
                                <input
                                    {...register("email", { 
                                        required: "Email is required",
                                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                                    })}
                                    type="email"
                                    className="clay-input"
                                    placeholder="john@example.com"
                                />
                                {errors.email && <p className="text-red-600 text-xs font-bold mt-1">{errors.email.message}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold mb-1.5">Phone Number</label>
                                    <input {...register("phone")} type="tel" className="clay-input" placeholder="+880 1234 567890" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1.5">Department *</label>
                                    <select {...register("department", { required: "Please select a department" })} className="clay-input">
                                        <option value="">Select Department</option>
                                        {departments.map((dept) => (
                                            <option key={dept.value} value={dept.value}>{dept.label}</option>
                                        ))}
                                    </select>
                                    {errors.department && <p className="text-red-600 text-xs font-bold mt-1">{errors.department.message}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Subject *</label>
                                <input
                                    {...register("subject", { required: "Subject is required" })}
                                    type="text"
                                    className="clay-input"
                                    placeholder="Brief description of your inquiry"
                                />
                                {errors.subject && <p className="text-red-600 text-xs font-bold mt-1">{errors.subject.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Message *</label>
                                <textarea
                                    {...register("message", { required: "Message is required" })}
                                    rows={5}
                                    className="clay-input min-h-[120px]"
                                    placeholder="Please provide details about your inquiry..."
                                ></textarea>
                                {errors.message && <p className="text-red-600 text-xs font-bold mt-1">{errors.message.message}</p>}
                            </div>

                            <button type="submit" className="clay-btn w-full">
                                <Send size={18} strokeWidth={2} />
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div className="space-y-6">
                        <div className="clay-card is-static p-6 space-y-3" style={{ background: 'var(--mint)' }}>
                            <div className="flex items-center gap-3">
                                <span className="icon-tile sm plain"><MessageCircle size={18} strokeWidth={2} /></span>
                                <h3 className="text-xl font-bold">Live Chat Support</h3>
                            </div>
                            <p className="text-sm text-[var(--text)]/80">
                                Get instant help from our support team for urgent delivery matters.
                            </p>
                            <button className="clay-btn plain sm">Start Live Chat</button>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold">Quick FAQ</h3>
                            {faqs.map((faq, index) => (
                                <div key={index} className="clay-card is-static p-5">
                                    <h4 className="font-bold mb-1.5">{faq.question}</h4>
                                    <p className="text-[var(--muted)] text-sm">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default ContactPage;