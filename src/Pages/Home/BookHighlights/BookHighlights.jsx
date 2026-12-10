import React from 'react';
import { Star, TrendingUp, Award, Clock } from 'lucide-react';
import { Link } from 'react-router';

const BookHighlights = () => {
    const highlights = [
        {
            id: 1,
            category: "Trending Now",
            icon: <TrendingUp size={20} />,
            books: [
                {
                    title: "The Seven Husbands of Evelyn Hugo",
                    author: "Taylor Jenkins Reid",
                    rating: 4.8,
                    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300",
                    price: "৳450",
                    badge: "Most Borrowed"
                },
                {
                    title: "Atomic Habits",
                    author: "James Clear",
                    rating: 4.9,
                    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=300",
                    price: "৳520",
                    badge: "Self-Help #1"
                }
            ],
            color: "bg-red-500"
        },
        {
            id: 2,
            category: "Award Winners",
            icon: <Award size={20} />,
            books: [
                {
                    title: "Klara and the Sun",
                    author: "Kazuo Ishiguro",
                    rating: 4.7,
                    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=300",
                    price: "৳680",
                    badge: "Nobel Prize Winner"
                },
                {
                    title: "The Midnight Library",
                    author: "Matt Haig",
                    rating: 4.6,
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
                    price: "৳590",
                    badge: "Goodreads Choice"
                }
            ],
            color: "bg-yellow-500"
        },
        {
            id: 3,
            category: "Recently Added",
            icon: <Clock size={20} />,
            books: [
                {
                    title: "Project Hail Mary",
                    author: "Andy Weir",
                    rating: 4.8,
                    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=300",
                    price: "৳720",
                    badge: "New Arrival"
                },
                {
                    title: "The Thursday Murder Club",
                    author: "Richard Osman",
                    rating: 4.5,
                    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=300",
                    price: "৳480",
                    badge: "Mystery Hit"
                }
            ],
            color: "bg-green-500"
        }
    ];

    const tileColors = ['pink', 'star', 'mint'];

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <span className="pill star">
                    <Star size={14} strokeWidth={2} />
                    Featured Collections
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Handpicked Book Highlights
                </h2>
                <p className="text-[var(--muted)]">
                    Popular, award-winning, and recently spotlighted picks from our community.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                {highlights.map((highlight, hIdx) => (
                    <div key={highlight.id} className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className={`icon-tile sm ${tileColors[hIdx % tileColors.length]}`}>
                                {highlight.icon}
                            </div>
                            <h3 className="text-xl font-bold">{highlight.category}</h3>
                        </div>

                        <div className="space-y-4">
                            {highlight.books.map((book, index) => (
                                <div key={index} className="clay-card is-static p-4 flex gap-4 items-center">
                                    <img 
                                        src={book.image} 
                                        alt={book.title}
                                        className="w-16 h-24 object-cover rounded-xl border-2 border-[var(--text)] shrink-0"
                                    />
                                    <div className="flex-1 min-w-0 space-y-1">
                                        <span className="pill plain text-[11px] !py-0.5 !px-2">{book.badge}</span>
                                        <h4 className="font-bold text-base truncate">{book.title}</h4>
                                        <p className="text-[var(--muted)] text-xs truncate">by {book.author}</p>
                                        <p className="font-title font-bold text-base pt-1">{book.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link to="/books" className="clay-btn plain sm w-full">
                            View All in {highlight.category} →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookHighlights;