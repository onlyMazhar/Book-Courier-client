import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../../../Hooks/useAuth';
import OrderTable from './OrderTable';

const ManageOrders = () => {
    const { user } = useAuth();

    const { data: manageOrders = [], refetch } = useQuery({
        queryKey: ['manage-orders', user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/manage-orders?email=${user?.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Manage Orders</h1>
                <p className="text-sm text-[var(--muted)]">Update shipping status or cancel customer orders</p>
            </div>

            <div className="clay-card is-static overflow-hidden">
                <div className="clay-table-wrap">
                    <table className="clay-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Book</th>
                                <th>Order Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {manageOrders.map(order => (
                                <OrderTable
                                    key={order._id}
                                    order={order}
                                    refetchOrders={refetch}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageOrders;
