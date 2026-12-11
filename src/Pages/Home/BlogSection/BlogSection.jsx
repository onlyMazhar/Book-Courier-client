import React from 'react';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

const BlogSection = () => {
    const blogPosts = [
        {
            id: 1,
            title: "10 Must-Read Books That Will Change Your Perspective",
            excerpt: "Discover transformative literature that challenges conventional thinking and opens new worlds of understanding.",
            author: "Sarah Ahmed",
            date: "January 15, 2025",
            readTime: "5 min read",
            image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600",
            category: "Book Reviews",
            featured: true
        },
        {
            id: 2,
            title: "The Rise of Digital Libraries in Bangladesh",
            excerpt: "How technology is revolutionizing access to books and creating new opportunities for readers across the country.",
            author: "Rafiq Hassan",
            date: "January 12, 2025",
            readTime: "7 min read",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
            category: "Technology"
        },
        {
            id: 3,
            title: "Building a Reading Habit: A Complete Guide",
            excerpt: "Practical tips and strategies to develop a consistent reading routine that fits your busy lifestyle.",
            author: "Nadia Khan",
            date: "January 10, 2025",
            readTime: "6 min read",
            image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600",
            category: "Lifestyle"
        },
        {
            id: 4,
            title: "Local Authors Making Global Impact",
            excerpt: "Celebrating Bangladeshi writers who are gaining international recognition and inspiring the next generation.",
            author: "Karim Rahman",
            date: "January 8, 2025",
            readTime: "4 min read",
            image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
            category: "Authors"
        }
    ];

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 gap-4">
                <div className="space-y-2">
                    <span className="pill secondary">
                        <BookOpen size={14} strokeWidth={2} />
                        Reading Community
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Latest from Our Blog
                    </h2>
                    <p className="text-[var(--muted)] max-w-xl">
                        Book reviews, reading tips, and stories from our community of readers.
                    </p>
                </div>
                <Link to="/books" className="clay-btn plain sm self-start sm:self-auto">
                    Explore Books
                    <ArrowRight size={16} strokeWidth={2} />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {blogPosts.filter(post => !post.featured).map((post) => (
                    <article key={post.id} className="clay-card is-static overflow-hidden flex flex-col">
                        <div className="relative">
                            <img 
                                src={post.image} 
                                alt={post.title}
                                className="w-full h-44 object-cover border-b-2 border-[var(--line)]"
                            />
                            <span className="pill plain absolute top-3 left-3 text-xs">
                                {post.category}
                            </span>
                        </div>
                        
                        <div className="p-5 flex flex-col flex-1 gap-3">
                            <h3 className="text-lg font-bold leading-snug">
                                {post.title}
                            </h3>
                            <p className="text-[var(--muted)] text-sm leading-relaxed line-clamp-3 flex-1">
                                {post.excerpt}
                            </p>
                            
                            <div className="flex items-center justify-between text-xs font-semibold text-[var(--muted)] pt-2">
                                <span className="inline-flex items-center gap-1">
                                    <User size={14} strokeWidth={2} />
                                    {post.author}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Calendar size={14} strokeWidth={2} />
                                    {post.readTime}
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default BlogSection;