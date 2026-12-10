import React, { useState } from 'react';
import { Mail, Gift, BookOpen, Bell, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const Newsletter = () => {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = (data) => { 
        console.log("Newsletter subscription:", data);
        // Here you would typically send the data to your backend
        toast.success("Successfully subscribed to our newsletter!");
        setIsSubscribed(true);
        reset();
        
        // Reset the success state after 3 seconds
        setTimeout(() => {
            setIsSubscribed(false);
        }, 3000);
    };

    const benefits = [
        {
            icon: <BookOpen size={24} />,
            title: "Weekly Book Picks",
            description: "Curated recommendations from our librarians"
        },
        {
            icon: <Gift size={24} />,
            title: "Exclusive Offers",
            description: "Special discounts and early access to sales"
        },
        {
            icon: <Bell size={24} />,
            title: "New Arrivals",
            description: "Be the first to know about latest additions"
        }
    ];

    const tileColors = ['mint', 'pink', 'blue'];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 space-y-3">
                <span className="pill mint">
                    <Mail size={14} strokeWidth={2} />
                    Stay Connected
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Join Our Reading Community
                </h2>
                <p className="text-[var(--muted)] max-w-2xl mx-auto">
                    Get weekly book recommendations and new arrivals from our local library network.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {benefits.map((benefit, index) => (
                    <div key={index} className="soft-card text-center flex flex-col items-center gap-3">
                        <div className={`icon-tile ${tileColors[index % tileColors.length]}`}>
                            {benefit.icon}
                        </div>
                        <h3 className="text-lg font-bold">{benefit.title}</h3>
                        <p className="text-[var(--muted)] text-sm">{benefit.description}</p>
                    </div>
                ))}
            </div>

            <div className="clay-card is-static p-6 sm:p-10" style={{ background: 'var(--lavender)' }}>
                {!isSubscribed ? (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Your Name</label>
                                <input
                                    {...register("name", { required: "Name is required" })}
                                    type="text"
                                    placeholder="Your Name"
                                    className="clay-input"
                                />
                                {errors.name && (
                                    <p className="text-red-700 text-xs font-bold mt-1">{errors.name.message}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Your Email</label>
                                <input
                                    {...register("email", { 
                                        required: "Email is required",
                                        pattern: {
                                            value: /^\S+@\S+$/i,
                                            message: "Invalid email address"
                                        }
                                    })}
                                    type="email"
                                    placeholder="you@example.com"
                                    className="clay-input"
                                />
                                {errors.email && (
                                    <p className="text-red-700 text-xs font-bold mt-1">{errors.email.message}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm font-bold mb-2.5">What interests you most?</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {["Fiction", "Non-Fiction", "Academic", "Children's Books"].map((category) => (
                                    <label key={category} className="flex items-center gap-2 bg-white border-2 border-[var(--text)] rounded-xl px-3 py-2 cursor-pointer text-sm font-bold">
                                        <input
                                            {...register("interests")}
                                            type="checkbox"
                                            value={category}
                                            className="w-4 h-4 accent-[#22c55e]"
                                        />
                                        <span>{category}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="text-center pt-2">
                            <button type="submit" className="clay-btn w-full sm:w-auto">
                                Subscribe to Newsletter
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="text-center py-6 space-y-3">
                        <div className="icon-tile mint mx-auto">
                            <Check size={24} strokeWidth={2} />
                        </div>
                        <h3 className="text-2xl font-bold">Welcome to Our Community!</h3>
                        <p className="text-[var(--muted)]">
                            Thank you for subscribing. You'll receive your first newsletter soon.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Newsletter;