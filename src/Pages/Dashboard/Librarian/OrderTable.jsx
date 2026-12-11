import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const OrderTable = ({ order, refetchOrders }) => {
    const {
        _id,
        bookName,
        writtenBy,
        status,
        createdAt,
        customerEmail,
        customerName,
        address,
    } = order || {};

    const [orderStatus, setOrderStatus] = useState(status || "pending");
    const [loading, setLoading] = useState(false);

    const handleStatusChange = async (newStatus) => {
        try {
            await axios.patch(
                `${import.meta.env.VITE_API_URL}/orders/${order._id}/status`,
                { status: newStatus }
            );
            toast.success("Status Updated")
            setOrderStatus(newStatus);
            if (refetchOrders) refetchOrders(); // refresh the table
        } catch (err) {
            console.error(err);
        }
    };


    // const handleCancel = async () => {
    //     if (!window.confirm("Are you sure you want to cancel this order?")) return;
    //     setLoading(true);
    //     try {
    //         await axios.patch(`${import.meta.env.VITE_API_URL}/orders/${_id}/cancel`);
    //         setOrderStatus("cancelled");
    //         refetchOrders();
    //     } catch (err) {
    //         console.error(err);
    //         alert("Failed to cancel order");
    //     } finally {
    //         setLoading(false);
    //     }
    // };
    const handleCancel = async () => {
        // SweetAlert2 Confirmation Dialog
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to cancel this order?",
            icon: "warning",
            showCancelButton: true,
            buttonsStyling: false,
            customClass: {
                confirmButton: "clay-btn tint-accent sm mr-2",
                cancelButton: "clay-btn plain sm"
            },
            confirmButtonText: "Yes, cancel it!"
        });

        // If user clicks "Cancel" or closes the modal, stop execution
        if (!result.isConfirmed) return;

        setLoading(true);
        try {
            await axios.patch(`${import.meta.env.VITE_API_URL}/orders/${_id}/cancel`);
            setOrderStatus("cancelled");
            refetchOrders();

            // Success Alert
            Swal.fire({
                title: "Cancelled!",
                text: "Your order has been cancelled.",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });

        } catch (err) {
            console.error(err);
            // Error Alert
            Swal.fire({
                title: "Error!",
                text: "Failed to cancel order",
                icon: "error"
            });
        } finally {
            setLoading(false);
        }
    };

    const statusOptions = ["pending", "shipped", "delivered"];

    return (
        <tr>
            <td>
                <p className="font-bold text-sm">{customerName}</p>
                <p className="text-xs text-[var(--muted)]">{address}</p>
                <small className="text-[var(--muted)]">{customerEmail}</small>
            </td>

            <td>
                <p className="font-bold text-sm">{bookName}</p>
                <small className="text-[var(--muted)]">By {writtenBy}</small>
            </td>

            <td className="text-sm font-semibold whitespace-nowrap">
                {new Date(createdAt).toLocaleDateString()}
            </td>

            <td>
                {orderStatus !== "cancelled" ? (
                    <select
                        value={orderStatus}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="clay-input !min-h-[36px] !py-1 !px-3 text-xs w-32"
                        disabled={loading}
                    >
                        {statusOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                ) : (
                    <span className="pill accent text-xs">Cancelled</span>
                )}
            </td>

            <td>
                <button
                    onClick={handleCancel}
                    className="clay-btn tint-accent sm"
                    disabled={orderStatus === "cancelled" || loading}
                >
                    Cancel
                </button>
            </td>
        </tr>
    );
};

export default OrderTable;