import React from 'react';
import { BookOpen, GraduationCap, Heart, Zap, Globe, Briefcase, Baby, Palette } from 'lucide-react';
import { Link } from 'react-router';

const BookCategories = () => {
    const categories = [
        {
            id: 1,
            name: "Fiction & Literature",
            icon: <BookOpen size={32} />,
            count: "2,450+ books",
            color: "bg-blue-500",
            description: "Novels, short stories, and literary classics"
        },
        {
            id: 2,
            name: "Academic & Education",
            icon: <GraduationCap size={32} />,
            count: "1,800+ books",
            color: "bg-green-500",
            description: "Textbooks, research papers, and study guides"
        },
        {
            id: 3,
            name: "Romance & Drama",
            icon: <Heart size={32} />,
            count: "950+ books",
            color: "bg-pink-500",
            description: "Love stories, romantic novels, and drama"
        },
        {
            id: 4,
            name: "Science & Technology",
            icon: <Zap size={32} />,
            count: "1,200+ books",
            color: "bg-yellow-500",
            description: "Programming, engineering, and scientific research"
        },
        {
            id: 5,
            name: "History & Culture",
            icon: <Globe size={32} />,
            count: "750+ books",
            color: "bg-purple-500",
            description: "Historical events, cultural studies, and biographies"
        },
        {
            id: 6,
            name: "Business & Finance",
            icon: <Briefcase size={32} />,
            count: "650+ books",
            color: "bg-orange-500",
            description: "Entrepreneurship, economics, and business strategy"
        },
        {
            id: 7,
            name: "Children's Books",
            icon: <Baby size={32} />,
            count: "1,100+ books",
            color: "bg-cyan-500",
            description: "Picture books, fairy tales, and educational content"
        },
        {
            id: 8,
            name: "Arts & Design",
            icon: <Palette size={32} />,
            count: "420+ books",
            color: "bg-red-500",
            description: "Art history, design principles, and creative guides"
        }
    ];

    const tileColors = ['blue', 'mint', 'pink', 'star', 'lavender', 'pink', 'blue', 'mint'];

    return (
        <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <span className="pill blue">
                    <BookOpen size={14} strokeWidth={2} />
                    Browse by Category
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">
                    Discover Your Next Great Read
                </h2>
                <p className="text-[var(--muted)]">
                    From bestselling fiction to academic resources, explore books by genre.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {categories.map((category, idx) => (
                    <Link
                        key={category.id}
                        to={`/books?category=${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                        className="clay-card p-6 flex flex-col gap-3 no-underline"
                    >
                        <div className={`icon-tile ${tileColors[idx % tileColors.length]}`}>
                            {React.cloneElement(category.icon, { size: 22, strokeWidth: 2 })}
                        </div>
                        <h3 className="text-lg font-bold">{category.name}</h3>
                        <p className="text-sm text-[var(--muted)] leading-relaxed flex-1">
                            {category.description}
                        </p>
                        <div className="flex items-center justify-between pt-2">
                            <span className="pill plain text-xs">{category.count}</span>
                            <span className="text-xs font-bold">Browse →</span>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="text-center">
                <Link to="/books" className="clay-btn secondary">
                    View All Categories
                </Link>
            </div>
        </div>
    );
};

export default BookCategories;