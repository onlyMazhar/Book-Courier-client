import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const MyOrderTable = ({ order, setSelectedOrder }) => {
    const { bookName, bookImg, writtenBy, status, price, createdAt } = order || {};
    console.log("From Order Table---------------------------------------------- ", order)
    const queryClient = useQueryClient();

    const handleCancel = async (id) => {
        await axios.patch(
            `${import.meta.env.VITE_API_URL}/orders/cancel/${id}`
        );
        queryClient.invalidateQueries(['my-orders']);
    };

    const statusPillClass =
        status === 'delivered' ? '' :
        status === 'cancelled' ? 'accent' :
        'secondary';

    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <img src={bookImg} alt={bookName} className="w-11 h-14 object-cover rounded-xl border-2 border-[var(--line)] shrink-0" />
                    <div>
                        <div className="font-bold text-sm">{bookName}</div>
                        <small className="text-[var(--muted)]">By {writtenBy}</small>
                    </div>
                </div>
            </td>

            <td className="text-sm font-semibold">{new Date(createdAt).toLocaleDateString()}</td>
            <td className="font-title font-bold">৳{price}</td>
            <td>
                <span className={`pill text-xs ${order.paymentStatus === 'paid' ? '' : 'secondary'}`}>
                    {order.paymentStatus || 'unpaid'}
                </span>
            </td>
            <td>
                <span className={`pill text-xs capitalize ${statusPillClass}`}>
                    {status}
                </span>
            </td>

            <td>
                {order.status === 'pending' && (
                    <div className="flex flex-wrap gap-2">
                        <button
                            className="clay-btn sm"
                            onClick={() => setSelectedOrder(order)}
                        >
                            Pay Now
                        </button>

                        <button
                            className="clay-btn tint-accent sm"
                            onClick={() => handleCancel(order._id)}
                        >
                            Cancel
                        </button>
                    </div>
                )}
            </td>
        </tr>
    );
};

export default MyOrderTable;