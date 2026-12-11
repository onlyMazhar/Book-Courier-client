import React from 'react';

const CardSkeleton = () => {
    return (
        <div className="clay-card is-static book-card animate-pulse">
            <div className="cover bg-[var(--skeleton)]" />
            <div className="h-5 bg-[var(--skeleton)] rounded-lg w-4/5 mt-1" />
            <div className="h-4 bg-[var(--skeleton)] rounded-lg w-1/2" />
            <div className="foot mt-auto">
                <div className="h-6 bg-[var(--skeleton)] rounded-lg w-16" />
                <div className="h-9 bg-[var(--skeleton)] rounded-xl w-20" />
            </div>
        </div>
    );
};

// Grid of skeleton cards
export const CardSkeletonGrid = ({ count = 8 }) => {
    return (
        <div className="book-grid">
            {[...Array(count)].map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    );
};

export default CardSkeleton;