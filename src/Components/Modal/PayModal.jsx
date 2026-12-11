import axios from 'axios';
import { useAuth } from '../../Hooks/useAuth';


const PayModal = ({ order, onClose }) => {
    const { user } = useAuth();
    const { _id, bookName, bookImg, price, librarian,   category, quantity, writtenBy } = order || {};
    // console.log("----------------------  -- from modal -- --INFO HERE_---------------------->>>>>>>>>> ", order)

    const handlePayment = async () => {
        const orderInfo = {
            bookId: _id,
            bookName,
            category,
            price: price,
            quantity,
            bookImg,
            writtenBy ,
            librarian,
            customer: {
                customerName: user?.displayName,
                customerEmail: user?.email,
                imgae: user?.photoURL
            }
        }

        const { data } = await axios.post(
            `${import.meta.env.VITE_API_URL}/create-checkout-seassion`,
            orderInfo
        );
// console.log("---------------------- Order INFO HERE_---------------------->>>>>>>>>> ", orderInfo)
        window.location.href = data.url;
    };

    return (
        <div className="clay-modal-backdrop" role="dialog" aria-modal="true">
            <div className="clay-card is-static w-full max-w-md p-6 space-y-4">
                <h3 className="font-bold text-xl">Confirm Payment</h3>
                <div className="w-full">
                    <img
                        src={bookImg}
                        alt={bookName}
                        className="mx-auto w-full h-64 object-cover rounded-2xl border-2 border-[var(--line)]"
                    />
                </div>
                <div className="space-y-1 text-sm">
                    <p><strong>Book:</strong> {bookName}</p>
                    <p><strong>Quantity:</strong> {1}</p>
                    <p><strong>Price:</strong> ৳{price}</p>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button className="clay-btn plain sm" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className="clay-btn sm"
                        onClick={handlePayment}
                    >
                        Pay Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PayModal;
