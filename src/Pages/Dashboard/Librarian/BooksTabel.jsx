import axios from 'axios';
import { Link } from 'react-router';

const BooksTabel = ({ Book, refetch }) => {
    const { _id, name, image, author, status } = Book;

    const toggleStatus = async () => {
        const newStatus = status === 'published' ? 'unpublished' : 'published';

        await axios.patch(
            `${import.meta.env.VITE_API_URL}/books/status/${_id}`,
            { status: newStatus }
        );

        refetch();
    };

    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <img src={image} alt={name} className="w-11 h-14 object-cover rounded-xl border-2 border-[var(--line)] shrink-0" />
                    <div>
                        <div className="font-bold text-sm">{name}</div>
                        <small className="text-[var(--muted)]">By {author}</small>
                    </div>
                </div>
            </td>

            <td>
                <span className={`pill text-xs capitalize ${status === 'published' ? '' : 'secondary'}`}>
                    {status}
                </span>
            </td>

            <td>
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={toggleStatus}
                        className={`clay-btn sm ${status === 'published' ? 'plain' : 'tint-primary'}`}
                    >
                        {status === 'published' ? 'Unpublish' : 'Publish'}
                    </button>

                    <Link to={`/dashboard/edit-book/${_id}`} className="clay-btn secondary sm">
                        Edit
                    </Link>
                </div>
            </td>
        </tr>
    );
};

export default BooksTabel;
