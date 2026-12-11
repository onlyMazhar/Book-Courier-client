import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';

const ManageBooks = () => {
    const axiosSecure = useAxiosSecure(); // secure axios instance
    const queryClient = useQueryClient();

    // Fetch all books
    const { data: books = [], isLoading } = useQuery({
        queryKey: ['admin-books'],
        queryFn: async () => {
            const res = await axiosSecure.get('/admin/books');
            return res.data;
        },
    });

    // Mutation to toggle book status (publish/unpublish)
    const updateStatusMutation = useMutation({
        mutationFn: async ({ bookId, newStatus }) => {
            return axiosSecure.patch(`/admin/book/${bookId}/status`, { status: newStatus });
        },
        onSuccess: () => {
            toast.success('Book status updated!');
            queryClient.invalidateQueries(['admin-books']);
        },
        onError: (err) => {
            console.error(err);
            toast.error('Failed to update book status');
        },
    });

    // Mutation to delete a book
    const deleteBookMutation = useMutation({
        mutationFn: async (bookId) => {
            return axiosSecure.delete(`/admin/book/${bookId}`);
        },
        onSuccess: () => {
            toast.success('Book deleted successfully!');
            queryClient.invalidateQueries(['admin-books']);
        },
        onError: (err) => {
            console.error(err);
            toast.error('Failed to delete book');
        },
    });

    const handleToggleStatus = (book) => {
        const newStatus = book.status === 'published' ? 'unpublished' : 'published';
        updateStatusMutation.mutate({ bookId: book._id, newStatus });
    };

    const handleDelete = async (book) => {
        const result = await Swal.fire({
            title: `Delete "${book.name}"?`,
            text: 'This will also delete all orders for this book!',
            icon: 'warning',
            showCancelButton: true,
            buttonsStyling: false,
            customClass: {
                confirmButton: 'clay-btn tint-accent sm mr-2',
                cancelButton: 'clay-btn plain sm',
            },
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        });

        if (result.isConfirmed) {
            deleteBookMutation.mutate(book._id);
        }
    };

    if (isLoading)
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <p className="font-bold text-[var(--muted)]">Loading books...</p>
            </div>
        );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Manage Books</h1>
                <p className="text-sm text-[var(--muted)]">Publish, unpublish, or remove books from the catalog</p>
            </div>

            <div className="clay-card is-static overflow-hidden">
                <div className="clay-table-wrap">
                    <table className="clay-table">
                        <thead>
                            <tr>
                                <th>Book</th>
                                <th>Librarian</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book._id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <img src={book.image} alt={book.name} className="w-12 h-16 object-cover rounded-xl border-2 border-[var(--line)] shrink-0" />
                                            <div>
                                                <p className="font-bold text-sm">{book.name}</p>
                                                <small className="text-[var(--muted)]">By {book.author}</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <p className="font-semibold text-sm">{book.librarian?.name}</p>
                                        <small className="text-[var(--muted)]">{book.librarian?.email}</small>
                                    </td>
                                    <td>
                                        <button
                                            className={`pill text-xs cursor-pointer ${book.status === 'published' ? '' : 'secondary'}`}
                                            onClick={() => handleToggleStatus(book)}
                                        >
                                            {book.status}
                                        </button>
                                    </td>
                                    <td>
                                        <button
                                            className="clay-btn tint-accent sm"
                                            onClick={() => handleDelete(book)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageBooks;
