import { useQuery } from '@tanstack/react-query';
import axios from 'axios'; 
import { useAuth } from '../../../Hooks/useAuth';
import Loader from '../../../Components/Loader';
import Card from '../../../Components/Card';
import Container from '../../../Components/Container';

const Wishlist = () => {
    const { user } = useAuth();

    const { data: wishlist = [], isLoading } = useQuery({
        queryKey: ['wishlist', user?.email],
        queryFn: async () => {
            const res = await axios(`${import.meta.env.VITE_API_URL}/wishlist/${user?.email}`);
            return Array.isArray(res.data) ? res.data : [];
        },
        enabled: !!user?.email
    });

    if (isLoading) return <div className="dashboard-page"><Loader /></div>;

    return (
        <div className="dashboard-page">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">My Wishlist</h1>
                <p className="text-sm text-[var(--muted)]">Books you saved to read later</p>
            </div>
            {wishlist.length > 0 ? (
                <div className="book-grid">
                    {wishlist.map(book => <Card key={book._id} book={book} />)}
                </div>
            ) : (
                <div className="clay-card is-static text-center py-14 px-6">
                    <p className="text-xl font-bold text-[var(--muted)]">Your wishlist is empty</p>
                </div>
            )}
        </div>
    );
};

export default Wishlist;