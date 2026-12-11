import axios from 'axios';
import { CheckCircle } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';


const Payment = () => {
    const [searchParams] = useSearchParams()
    const sessionId = searchParams.get('session_id')
    console.log(sessionId)

    // useEffect(() => {
    //     if (sessionId) {
    //         axios.post(`${import.meta.env.VITE_API_URL}/payment-success`, { sessionId })
    //     }
    // }, [sessionId])

    useEffect(() => {
        if (sessionId) {
            axios.post(`${import.meta.env.VITE_API_URL}/payment-success`, { sessionId })
                .then(res => console.log('Payment saved:', res.data))
                .catch(err => console.error('Payment API error:', err));
        }
    }, [sessionId]);

    return (
        <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
            <div className="clay-card is-static max-w-md w-full text-center p-8 space-y-5">
                <div className="icon-tile primary mx-auto" style={{ width: 64, height: 64 }}>
                    <CheckCircle size={32} strokeWidth={2} />
                </div>

                <h2 className="text-2xl font-bold">
                    Payment Successful
                </h2>

                <p className="text-[var(--muted)] text-sm">
                    Thank you for your purchase. Your order has been placed successfully.
                </p>

                <div className="flex flex-col gap-3 pt-2">
                    <Link to="/dashboard/my-orders" className="clay-btn w-full">
                        View My Orders
                    </Link>

                    <Link to="/books" className="clay-btn plain w-full">
                        Continue Browsing
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Payment;