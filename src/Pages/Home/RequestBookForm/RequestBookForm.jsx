import React from 'react';
import { BookOpen, User, Mail, MessageSquare, Send, Calendar } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
 

const RequestBookForm = () => {
    const { register, handleSubmit, reset,  } = useForm();

    const onSubmit = (data) => { 
        console.log("Requested Book Data:", data);
        // Here you would typically send an axios.post to your '/requested-books' endpoint
        toast.success("Request submitted! We'll notify you if we find it.");
        reset();
    };

    return (
        <div className="clay-card is-static overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT SIDE: Information */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-5 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[var(--line)]" style={{ background: 'var(--tint-accent)' }}>
                <div className="icon-tile plain">
                    <BookOpen size={24} strokeWidth={2} />
                </div>
                <h2 className="text-3xl font-bold leading-tight">Can't find your favorite book?</h2>
                <p className="text-[var(--muted)] text-sm leading-relaxed">
                    Tell us the title and author. Our team will search through our network of libraries and try to bring it to your doorstep.
                </p>
                
                <div className="space-y-3 pt-2 text-sm font-bold">
                    <div className="flex items-center gap-3">
                        <span className="icon-tile sm plain">
                            <Calendar size={16} strokeWidth={2} />
                        </span>
                        <span>Response within 48 hours</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="icon-tile sm plain">
                            <Send size={16} strokeWidth={2} />
                        </span>
                        <span>Local library sourcing network</span>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE: Form */}
            <div className="lg:col-span-7 p-8 sm:p-10 bg-[var(--bg)]">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <h3 className="text-2xl font-bold mb-2">Book Request Form</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold mb-1.5">Your Name</label>
                            <input 
                                {...register("name", { required: true })}
                                type="text" 
                                placeholder="John Doe" 
                                className="clay-input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1.5">Email Address</label>
                            <input 
                                {...register("email", { required: true })}
                                type="email" 
                                placeholder="john@example.com" 
                                className="clay-input"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold mb-1.5">Book Title</label>
                            <input 
                                {...register("bookTitle", { required: true })}
                                type="text" 
                                placeholder="e.g. The Great Gatsby" 
                                className="clay-input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1.5">Author Name</label>
                            <input 
                                {...register("author")}
                                type="text" 
                                placeholder="e.g. F. Scott Fitzgerald" 
                                className="clay-input"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-1.5">Any specific edition or notes?</label>
                        <textarea 
                            {...register("notes")}
                            className="clay-input min-h-[110px]" 
                            placeholder="Hardcover, specific publisher, or language..."
                        ></textarea>
                    </div>

                    <button type="submit" className="clay-btn w-full">
                        Submit Request
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RequestBookForm;