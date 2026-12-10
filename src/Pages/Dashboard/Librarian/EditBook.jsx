import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";

const EditBook = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: book } = useQuery({
        queryKey: ['edit-book', id],
        queryFn: async () => {
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/books/edit/${id}`
            );
            return res.data;
        }
    });

    const { register, handleSubmit } = useForm({
        values: book
    });

    const onSubmit = async (data) => {
        await axios.patch(
            `${import.meta.env.VITE_API_URL}/books/edit/${id}`,
            data
        );
        navigate('/dashboard/my-inventories');
    };

    if (!book) return null;

    return (
        <div className="max-w-3xl mx-auto py-4">
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold">Edit Book</h1>
                <p className="text-sm text-[var(--muted)]">Update details for this catalog entry</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="clay-card is-static p-6 sm:p-8 space-y-5">
                <div>
                    <label className="block text-sm font-bold mb-1.5">Book Name</label>
                    <input
                        {...register("name", { required: true })}
                        className="clay-input"
                        placeholder="Enter book name"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold mb-1.5">Author</label>
                        <input
                            {...register("author", { required: true })}
                            className="clay-input"
                            placeholder="Author name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-1.5">Price (৳)</label>
                        <input
                            type="number"
                            {...register("price", { required: true, min: 1 })}
                            className="clay-input"
                            placeholder="Book price"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold mb-1.5">Description</label>
                    <textarea
                        {...register("description")}
                        rows={4}
                        className="clay-input min-h-[110px]"
                        placeholder="Book description"
                    />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        className="clay-btn plain"
                        onClick={() => window.history.back()}
                    >
                        Cancel
                    </button>

                    <button type="submit" className="clay-btn">
                        Update Book
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditBook;
