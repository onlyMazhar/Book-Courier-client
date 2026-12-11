import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Card from '../../Components/Card';
import { CardSkeletonGrid } from '../../Components/CardSkeleton';
import Container from '../../Components/Container';
import { Search, ArrowUpDown, Filter } from 'lucide-react';

const Books = () => {
    const [searchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOrder, setSortOrder] = useState('default');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { data: books = [], isLoading } = useQuery({
        queryKey: ['books'],
        queryFn: async () => {
            const result = await axios(`${import.meta.env.VITE_API_URL}/books`)
            return Array.isArray(result.data) ? result.data : [];
        },
    })

    // Get unique categories for filter
    const categories = ['all', ...new Set(books.map(book => book.category).filter(Boolean))];

    // Sync ?category= query parameter if it matches an available category
    useEffect(() => {
        const paramCategory = searchParams.get('category');
        if (!paramCategory || books.length === 0) return;
        const normalized = paramCategory.toLowerCase();
        const matched = categories.find(
            cat => cat !== 'all' && (cat.toLowerCase() === normalized || normalized.includes(cat.toLowerCase()))
        );
        if (matched) {
            setCategoryFilter(matched);
        }
    }, [searchParams, books]);

    // Filter and sort logic
    const filteredAndSortedBooks = books
        .filter(book => {
            const q = searchQuery.toLowerCase();
            const matchesSearch =
                (book.name || '').toLowerCase().includes(q) ||
                (book.author || '').toLowerCase().includes(q) ||
                (book.category || '').toLowerCase().includes(q);
            const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sortOrder === 'lowToHigh') return Number(a.price) - Number(b.price);
            if (sortOrder === 'highToLow') return Number(b.price) - Number(a.price);
            if (sortOrder === 'nameAZ') return (a.name || '').localeCompare(b.name || '');
            if (sortOrder === 'nameZA') return (b.name || '').localeCompare(a.name || '');
            return 0; // Default (no sorting)
        });

    return (
        <Container>
            <div className="py-10 sm:py-14">
                {/* Page Header */}
                <div className="text-center mb-10 space-y-3">
                    <span className="pill primary">Library Catalog</span>
                    <h1 className="text-3xl sm:text-5xl font-bold">
                        Browse Our Collection
                    </h1>
                    <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl mx-auto">
                        Discover books from local libraries across Dhaka. Find your next great read today.
                    </p>
                </div>

                {/* Search and Filter Controls */}
                <div className="clay-card is-static p-5 sm:p-6 mb-10">
                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        {/* Search Input */}
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} strokeWidth={2} />
                            <input
                                type="text"
                                placeholder="Search books by title, author, or keyword..."
                                className="clay-input !pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex items-center gap-2 w-full lg:w-auto">
                            <Filter size={18} strokeWidth={2} className="shrink-0" />
                            <select 
                                className="clay-input w-full lg:w-48"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category === 'all' ? 'All Categories' : category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="flex items-center gap-2 w-full lg:w-auto">
                            <ArrowUpDown size={18} strokeWidth={2} className="shrink-0" />
                            <select 
                                className="clay-input w-full lg:w-48"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                            >
                                <option value="default">Sort by</option>
                                <option value="lowToHigh">Price: Low to High</option>
                                <option value="highToLow">Price: High to Low</option>
                                <option value="nameAZ">Name: A to Z</option>
                                <option value="nameZA">Name: Z to A</option>
                            </select>
                        </div>
                    </div>

                    {/* Results Count */}
                    {!isLoading && (
                        <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
                            <p className="text-sm text-[var(--muted)] font-semibold">
                                {searchQuery || categoryFilter !== 'all' ? (
                                    <>
                                        Showing <span className="text-[var(--text)] font-bold">{filteredAndSortedBooks.length}</span> results
                                        {searchQuery && <> for "<span className="text-[var(--text)] font-bold">{searchQuery}</span>"</>}
                                        {categoryFilter !== 'all' && <> in <span className="text-[var(--text)] font-bold">{categoryFilter}</span></>}
                                    </>
                                ) : (
                                    <>Showing <span className="text-[var(--text)] font-bold">{books.length}</span> books</>
                                )}
                            </p>
                        </div>
                    )}
                </div>

                {/* Loading State */}
                {isLoading && <CardSkeletonGrid count={12} />}

                {/* Books Grid */}
                {!isLoading && filteredAndSortedBooks.length > 0 && (
                    <div className="book-grid">
                        {filteredAndSortedBooks.map(book => (
                            <Card key={book._id} book={book} />
                        ))}
                    </div>
                )}

                {/* No Results */}
                {!isLoading && filteredAndSortedBooks.length === 0 && (
                    <div className="clay-card is-static text-center py-14 px-6 max-w-md mx-auto space-y-4">
                        <div className="icon-tile secondary mx-auto">
                            <Search size={24} strokeWidth={2} />
                        </div>
                        <h3 className="text-2xl font-bold">No books found</h3>
                        <p className="text-[var(--muted)] text-sm">
                            {searchQuery ? (
                                <>No books match your search for "<strong>{searchQuery}</strong>"</>
                            ) : (
                                <>No books found in the selected category</>
                            )}
                        </p>
                        <button 
                            onClick={() => {
                                setSearchQuery('');
                                setCategoryFilter('all');
                                setSortOrder('default');
                            }}
                            className="clay-btn sm"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </Container>
    );
};

export default Books;