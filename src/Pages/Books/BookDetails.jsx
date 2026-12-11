import React, { useEffect, useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../../Hooks/useAuth';
import { useParams, Link, useNavigate, useLocation } from 'react-router';
import Container from '../../Components/Container';
import Card from '../../Components/Card';
import { CardSkeletonGrid } from '../../Components/CardSkeleton';
import { 
    BookOpen, 
    MapPin, 
    Phone, 
    User, 
    Info, 
    CheckCircle, 
    Heart, 
    Star,
    Calendar,
    Package,
    Shield,
    Truck,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    Eye,
    Share2,
    MessageCircle
} from 'lucide-react';

const BookDetails = () => {
    const { register, handleSubmit, reset } = useForm();
    const { user } = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        setCurrentImageIndex(0);
        window.scrollTo(0, 0);
    }, [id]);

    // Fetch book details
    const { data: bookData, isLoading } = useQuery({
        queryKey: ['book', id],
        enabled: Boolean(id && id !== 'undefined'),
        retry: false,
        queryFn: async () => {
            const res = await axios(`${import.meta.env.VITE_API_URL}/books/${id}`);
            return res.data?.result ?? (res.data?._id ? res.data : null);
        }
    });

    const book = bookData || {};

    // Fetch related books
    const { data: relatedBooks = [], isLoading: relatedLoading } = useQuery({
        queryKey: ['related-books', book?.category, id],
        queryFn: async () => {
            if (!book?.category) return [];
            const res = await axios(`${import.meta.env.VITE_API_URL}/books?category=${encodeURIComponent(book.category)}&limit=8`);
            return (Array.isArray(res.data) ? res.data : []).filter(b => b._id !== (book._id || id));
        },
        enabled: !!book?.category
    });

    // Wishlist mutation
    const { mutateAsync: addToWishlist } = useMutation({
        mutationFn: async (wishlistItem) => {
            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/wishlist`, wishlistItem);
            return data;
        },
        onSuccess: () => toast.success("Added to Wishlist!"),
        onError: (err) => toast.error(err.response?.data?.message || "Failed to add to wishlist")
    });

    const { _id, name, category, author, price, image, quantity, description, librarian, rating = 4.5, reviews = [], createdAt } = book;

    // Handle multiple images (fallback to single image)
    const images = Array.isArray(image) ? image : [image].filter(Boolean);
    const hasMultipleImages = images.length > 1;

    const handleWishlist = async () => {
        if (!user) return toast.warning("Please login to add to wishlist");
        
        const wishlistItem = {
            bookId: _id,
            name,
            image: images[0],
            price,
            author,
            category,
            userEmail: user?.email
        };

        await addToWishlist(wishlistItem);
    };

    const handleRentClick = () => {
        if (!user) {
            toast.warning("Please login to rent this book");
            navigate("/login", { state: { from: location } });
            return;
        }
        document.getElementById("pay_modal").showModal();
    };

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success("Book link copied to clipboard!");
        } catch {
            toast.info("Copy the URL from your browser address bar to share.");
        }
    };

    const handleOrder = async (data) => {
        if (!user) {
            toast.warning("Please login to place an order");
            navigate("/login", { state: { from: location } });
            return;
        }
        const orderData = {
            customerName: user?.displayName,
            customerEmail: user?.email,
            phone: data.phone,
            address: data.address,
            bookId: _id,
            bookName: name,
            quantity: 1,
            category,
            price: price,
            status: 'pending',
            bookImg: images[0],
            writtenBy: author,
            librarian: librarian?.email
        };

        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/orders`, orderData);
            toast.success("Order placed successfully");
            reset();
            document.getElementById("pay_modal").close();
        } catch {
            toast.error("Failed to place order");
        }
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Mock reviews data (replace with real data when available)
    const mockReviews = reviews.length > 0 ? reviews : [
        { id: 1, user: "Ahmed Hassan", rating: 5, comment: "Excellent book! Great condition and fast delivery.", date: "2025-01-15", verified: true },
        { id: 2, user: "Sarah Khan", rating: 4, comment: "Good read, exactly as described. Recommended!", date: "2025-01-10", verified: true },
        { id: 3, user: "Rafiq Ahmed", rating: 5, comment: "Perfect condition and amazing story. Will rent again!", date: "2025-01-08", verified: false }
    ];

    if (isLoading) {
        return (
            <Container>
                <div className="py-12">
                    <div className="animate-pulse grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="aspect-[2/3] bg-[var(--skeleton)] rounded-3xl border-2 border-[var(--line)]" />
                        <div className="space-y-4">
                            <div className="h-8 bg-[var(--skeleton)] rounded-xl w-3/4" />
                            <div className="h-6 bg-[var(--skeleton)] rounded-xl w-1/2" />
                            <div className="h-32 bg-[var(--skeleton)] rounded-2xl" />
                        </div>
                    </div>
                </div>
            </Container>
        );
    }

    if (!book?._id) {
        return (
            <Container>
                <div className="py-16">
                    <div className="clay-card is-static max-w-md mx-auto p-10 text-center space-y-4">
                        <h2 className="text-3xl font-bold">Book Not Found</h2>
                        <p className="text-[var(--muted)]">The book you're looking for doesn't exist or has been removed.</p>
                        <Link to="/books" className="clay-btn">
                            Browse All Books
                        </Link>
                    </div>
                </div>
            </Container>
        );
    }

    return (
        <Container>
            <div className="py-10 sm:py-14">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm font-semibold text-[var(--muted)] mb-8 flex-wrap">
                    <Link to="/" className="hover:text-[var(--text)]">Home</Link>
                    <span>/</span>
                    <Link to="/books" className="hover:text-[var(--text)]">Books</Link>
                    <span>/</span>
                    <span className="text-[var(--text)]">{name}</span>
                </nav>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14 items-start">
                    {/* Left: Images */}
                    <div className="space-y-4">
                        <div className="clay-card is-static p-4">
                            <div className="relative aspect-[2/3] max-h-[540px] mx-auto rounded-2xl overflow-hidden border-2 border-[var(--line)] bg-[var(--page)]">
                                <img
                                    src={images[currentImageIndex] || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600'}
                                    alt={name}
                                    className="w-full h-full object-cover"
                                />
                                
                                {hasMultipleImages && (
                                    <>
                                        <button
                                            onClick={prevImage}
                                            className="clay-btn plain sm !p-0 w-9 h-9 absolute left-3 top-1/2 -translate-y-1/2"
                                            aria-label="Previous image"
                                        >
                                            <ChevronLeft size={18} strokeWidth={2} />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="clay-btn plain sm !p-0 w-9 h-9 absolute right-3 top-1/2 -translate-y-1/2"
                                            aria-label="Next image"
                                        >
                                            <ChevronRight size={18} strokeWidth={2} />
                                        </button>
                                        <div className="pill plain absolute bottom-3 right-3 text-xs">
                                            {currentImageIndex + 1} / {images.length}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {hasMultipleImages && (
                            <div className="flex gap-3 overflow-x-auto pb-1">
                                {images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentImageIndex(index)}
                                        className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer ${
                                            index === currentImageIndex ? 'border-[var(--primary)]' : 'border-[var(--line)]'
                                        }`}
                                    >
                                        <img src={img} alt={`${name} ${index + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Book Info */}
                    <div className="clay-card is-static p-6 sm:p-8 space-y-6">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="pill">{category}</span>
                            {quantity < 5 && (
                                <span className="pill accent">Only {quantity} left</span>
                            )}
                        </div>

                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-2">
                                {name}
                            </h1>
                            <p className="text-lg text-[var(--muted)] font-semibold">by {author}</p>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-3 py-3 border-y border-[var(--border-subtle)]">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star 
                                        key={i} 
                                        size={18} 
                                        strokeWidth={2}
                                        fill={i < Math.floor(rating) ? 'var(--accent)' : 'none'}
                                        color="var(--line)"
                                    />
                                ))}
                                <span className="ml-1.5 font-bold">{rating}</span>
                            </div>
                            <span className="text-sm text-[var(--muted)] font-semibold">
                                ({mockReviews.length} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div className="rounded-2xl p-5 border-2 border-[var(--line)]" style={{ background: 'var(--page)' }}>
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-title text-3xl font-bold">৳{price}</span>
                                <span className="text-[var(--muted)] font-semibold">/week</span>
                            </div>
                            <p className="text-sm text-[var(--muted)]">Free delivery within Dhaka</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3">
                            <button onClick={handleRentClick} className="clay-btn flex-1">
                                Rent Now
                            </button>
                            <button 
                                onClick={handleWishlist}
                                className="clay-btn tint-accent !px-4"
                                title="Add to Wishlist"
                                aria-label="Add to Wishlist"
                            >
                                <Heart size={20} strokeWidth={2} />
                            </button>
                            <button 
                                onClick={handleShare}
                                className="clay-btn secondary !px-4"
                                title="Share Book"
                                aria-label="Share Book"
                            >
                                <Share2 size={20} strokeWidth={2} />
                            </button>
                        </div>

                        {/* Quick Info */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="soft-card !p-4">
                                <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--muted)]">
                                    <Package size={15} strokeWidth={2} />
                                    <span>Availability</span>
                                </div>
                                <p className="font-bold text-sm">{quantity} copies available</p>
                            </div>
                            <div className="soft-card !p-4">
                                <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--muted)]">
                                    <Calendar size={15} strokeWidth={2} />
                                    <span>Added</span>
                                </div>
                                <p className="font-bold text-sm">
                                    {createdAt ? new Date(createdAt).toLocaleDateString() : 'Recently'}
                                </p>
                            </div>
                        </div>

                        {/* Librarian Info */}
                        {librarian && (
                            <div className="rounded-2xl p-4 border-2 border-[var(--line)] flex items-center gap-4" style={{ background: 'var(--tint-secondary)' }}>
                                <img 
                                    src={librarian.photo || `https://ui-avatars.com/api/?name=${librarian.name}&background=random`} 
                                    className="w-12 h-12 rounded-full object-cover border-2 border-[var(--line)] bg-[var(--bg)]" 
                                    alt={librarian.name} 
                                />
                                <div>
                                    <p className="font-bold">{librarian.name}</p>
                                    <p className="text-xs font-semibold text-[var(--muted)]">Verified Librarian • Dhaka</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tabbed Content */}
                <div className="mb-14">
                    <div className="flex flex-wrap gap-2 mb-5">
                        {[
                            { id: 'description', label: 'Description', icon: <Info size={16} strokeWidth={2} /> },
                            { id: 'specifications', label: 'Details', icon: <BookOpen size={16} strokeWidth={2} /> },
                            { id: 'reviews', label: `Reviews (${mockReviews.length})`, icon: <MessageCircle size={16} strokeWidth={2} /> }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`clay-btn sm ${activeTab === tab.id ? 'tint-primary' : 'plain'}`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="clay-card is-static p-6 sm:p-8">
                        {activeTab === 'description' && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold">About This Book</h3>
                                <p className="text-[var(--muted)] leading-relaxed">
                                    {description || "This is an excellent book that offers great value for readers. The content is well-written and engaging, making it a perfect choice for anyone interested in this subject matter."}
                                </p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                                    <div className="soft-card !p-4 flex items-center gap-3">
                                        <span className="icon-tile sm primary"><Shield size={18} strokeWidth={2} /></span>
                                        <div>
                                            <h4 className="font-bold text-sm">Quality Guaranteed</h4>
                                            <p className="text-xs text-[var(--muted)]">Verified condition</p>
                                        </div>
                                    </div>
                                    <div className="soft-card !p-4 flex items-center gap-3">
                                        <span className="icon-tile sm secondary"><Truck size={18} strokeWidth={2} /></span>
                                        <div>
                                            <h4 className="font-bold text-sm">Fast Delivery</h4>
                                            <p className="text-xs text-[var(--muted)]">Within 24 hours</p>
                                        </div>
                                    </div>
                                    <div className="soft-card !p-4 flex items-center gap-3">
                                        <span className="icon-tile sm accent"><RotateCcw size={18} strokeWidth={2} /></span>
                                        <div>
                                            <h4 className="font-bold text-sm">Easy Returns</h4>
                                            <p className="text-xs text-[var(--muted)]">7-day return policy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'specifications' && (
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Book Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                    <div className="space-y-3">
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Author</span>
                                            <span className="font-bold">{author}</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Category</span>
                                            <span className="font-bold">{category}</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Condition</span>
                                            <span className="pill text-xs">Excellent</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Language</span>
                                            <span className="font-bold">English</span>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Rental Period</span>
                                            <span className="font-bold">1-4 weeks</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Format</span>
                                            <span className="font-bold">Paperback</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Availability</span>
                                            <span className="font-bold">{quantity} copies</span>
                                        </div>
                                        <div className="flex justify-between py-2.5 border-b border-[var(--border-subtle)]">
                                            <span className="text-[var(--muted)] font-semibold">Location</span>
                                            <span className="font-bold">Dhaka</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                                    <h3 className="text-2xl font-bold">Customer Reviews</h3>
                                    <span className="pill accent">{rating} / 5</span>
                                </div>

                                <div className="space-y-5">
                                    {mockReviews.map((review) => (
                                        <div key={review.id} className="border-b border-[var(--border-subtle)] pb-5 last:border-b-0">
                                            <div className="flex items-center justify-between gap-3 mb-2">
                                                <div className="flex items-center gap-3">
                                                    <div className="icon-tile sm secondary font-title font-bold">
                                                        {review.user?.[0] || 'R'}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">{review.user}</p>
                                                        <div className="flex items-center gap-1 mt-0.5">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star 
                                                                    key={i} 
                                                                    size={12} 
                                                                    strokeWidth={2}
                                                                    fill={i < review.rating ? 'var(--accent)' : 'none'}
                                                                    color="var(--line)"
                                                                />
                                                            ))}
                                                            {review.verified && (
                                                                <span className="pill text-[11px] !py-0 !px-2 ml-1">Verified</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="text-xs font-semibold text-[var(--muted)]">
                                                    {new Date(review.date).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-[var(--muted)] leading-relaxed">{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Books Section */}
                <div>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold">Related Books</h2>
                        <Link to="/books" className="clay-btn secondary sm">
                            View All
                        </Link>
                    </div>

                    {relatedLoading ? (
                        <CardSkeletonGrid count={4} />
                    ) : relatedBooks.length > 0 ? (
                        <div className="book-grid">
                            {relatedBooks.slice(0, 4).map((relatedBook) => (
                                <Card key={relatedBook._id} book={relatedBook} />
                            ))}
                        </div>
                    ) : (
                        <div className="clay-card is-static text-center py-10">
                            <p className="text-[var(--muted)] font-semibold">No related books found</p>
                        </div>
                    )}
                </div>

                {/* Order Modal */}
                <dialog id="pay_modal" className="modal modal-bottom sm:modal-middle">
                    <div className="clay-card is-static w-full max-w-md p-6 sm:p-8 bg-[var(--bg)]">
                        <h3 className="text-2xl font-bold mb-5">Confirm Your Order</h3>
                        <form onSubmit={handleSubmit(handleOrder)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Customer Name</label>
                                <input 
                                    readOnly 
                                    value={user?.displayName || ''} 
                                    className="clay-input opacity-80" 
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Contact Phone</label>
                                <input
                                    type="tel"
                                    {...register("phone", { required: true })}
                                    placeholder="017XXXXXXXX"
                                    className="clay-input"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Delivery Address</label>
                                <textarea
                                    {...register("address", { required: true })}
                                    className="clay-input min-h-[96px]"
                                    placeholder="Full street address, City, Area"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-2">
                                <button 
                                    type="button" 
                                    onClick={() => document.getElementById("pay_modal").close()} 
                                    className="clay-btn plain sm"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="clay-btn sm">
                                    Confirm Order
                                </button>
                            </div>
                        </form>
                    </div>
                </dialog>
            </div>
        </Container>
    );
};

export default BookDetails;