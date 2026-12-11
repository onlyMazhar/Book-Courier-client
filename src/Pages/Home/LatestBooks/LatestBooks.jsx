import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ArrowRight, Sparkles } from 'lucide-react';
import React from 'react';
import Card from '../../../Components/Card';
import { CardSkeletonGrid } from '../../../Components/CardSkeleton';
import { Link } from 'react-router';

const LatestBooks = () => {
    const { data: books = [], isLoading } = useQuery({
        queryKey: ['latest-books'],
        queryFn: async () => {
            const result = await axios(`${import.meta.env.VITE_API_URL}/latest-books`);
            return result.data;
        },
    });

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                    <span className="pill secondary">
                        <Sparkles size={14} strokeWidth={2} />
                        Just Arrived
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Latest Arrivals
                    </h2>
                    <p className="text-[var(--muted)]">
                        Discover the newest additions to our collection
                    </p>
                </div>

                <Link to="/books" className="clay-btn secondary sm self-start sm:self-auto">
                    View all
                    <ArrowRight size={16} strokeWidth={2} />
                </Link>
            </div>

            {/* Loading State */}
            {isLoading && <CardSkeletonGrid count={8} />}

            {/* Books Grid */}
            {!isLoading && books.length > 0 && (
                <div className="book-grid">
                    {books.slice(0, 8).map((book) => (
                        <Card key={book._id} book={book} />
                    ))}
                </div>
            )}

            {/* No Books Available */}
            {!isLoading && books.length === 0 && (
                <div className="clay-card is-static text-center py-14 px-6 max-w-lg mx-auto space-y-4">
                    <div className="icon-tile secondary mx-auto">
                        <Sparkles size={24} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold">No New Books Yet</h3>
                    <p className="text-[var(--muted)] text-sm">
                        We're constantly adding new books to our collection. Check back soon for the latest arrivals!
                    </p>
                    <Link to="/books" className="clay-btn sm">
                        Browse All Books
                    </Link>
                </div>
            )}
        </div>
    );
};

export default LatestBooks;