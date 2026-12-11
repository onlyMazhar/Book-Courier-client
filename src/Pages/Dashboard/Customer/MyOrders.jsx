import React, { useState } from 'react';
import { useAuth } from '../../../Hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import PayModal from '../../../Components/Modal/PayModal';
 
import MyOrderTable from './MyOrderTable';

const MyOrders = () => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const { user } = useAuth();

    const { data: books = [] } = useQuery({
        queryKey: ['my-orders', user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/orders?email=${user.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });

    // if (isLoading) return 
    // console.log(books)

    return (
        <div className="dashboard-page">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">My Orders</h1>
                <p className="text-sm text-[var(--muted)]">Track your rentals, complete payments, or cancel pending orders</p>
            </div>

            <div className="clay-card is-static overflow-hidden">
                <div className="clay-table-wrap">
                    <table className="clay-table">
                        <thead>
                            <tr>
                                <th>Book</th>
                                <th>Order Date</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {books.map(order => (
                                <MyOrderTable
                                    key={order._id}
                                    order={order}
                                    setSelectedOrder={setSelectedOrder}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedOrder && (
                <PayModal
                    order={selectedOrder}
                    onClose={() => setSelectedOrder(null)}
                />
            )}
        </div>
    );
};

export default MyOrders;
