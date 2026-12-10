import React from 'react';
import { Link } from 'react-router';

const Card = ({ book }) => {
    if (!book) return null;

    const { _id, bookId, image, name, price, category, author, writtenBy } = book;
    const targetBookId = bookId || _id;
    const bookLink = targetBookId ? `/books/${targetBookId}` : '/books';
    const authorLabel = author || writtenBy || 'Unknown Author';

    return (
        <article className="clay-card book-card h-full">
            <Link to={bookLink} className="cover-wrap block">
                <img
                    src={image || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=400'}
                    alt={name}
                    className="cover"
                    loading="lazy"
                />
                {category && (
                    <span className="pill absolute top-2.5 left-2.5 text-xs">
                        {category}
                    </span>
                )}
            </Link>

            <Link to={bookLink} className="no-underline">
                <h3 className="text-base font-bold mt-1" title={name}>
                    {name}
                </h3>
            </Link>

            <p className="author" title={authorLabel}>
                {authorLabel}
            </p>

            <div className="foot mt-auto">
                <span className="font-bold text-lg font-title">
                    ৳{price}
                    <span className="text-xs font-sans font-semibold text-[var(--muted)] ml-0.5">/wk</span>
                </span>
                <Link to={bookLink} className="clay-btn sm">
                    View
                </Link>
            </div>
        </article>
    );
};

export default Card;