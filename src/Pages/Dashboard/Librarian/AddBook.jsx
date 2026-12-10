import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import axios from "axios";
import { uploadImage } from "../../../utils";
import { useAuth } from "../../../Hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

const AddBook = () => {
    const { user } = useAuth()
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset } = useForm();

    const { mutateAsync, reset: mutationReset } = useMutation({
        mutationFn: async payload => {
            await axios.post(`${import.meta.env.VITE_API_URL}/books`, payload)
        },
        onSuccess: (data) => {
            console.log("onsuccess->>", data)
            toast.success("Book Added")
            mutationReset()
        },
        onError: error => console.log(error),
        // onMutate: payload => console.log(payload)
        onSettled: (data, error) => {
            if (data) console.log("data print here", data)
            if (error) console.log('error', error)
        }
    })

    const handleAddBook = async (data) => {
        const { name, quantity, description, image, price, category, author, status } = data;
        const imageFile = image?.[0];

        try {
            const imageUrl = await uploadImage(imageFile);
            const bookData = {
                name,
                quantity: Number(quantity),
                description,
                category,
                author,
                status ,
                image: imageUrl,
                price: Number(price),
                createdAt: new Date(),
                librarian: {
                    name: user?.displayName,
                    email: user?.email,
                    photo: user?.photoURL
                }
            };
            await mutateAsync(bookData)
            // console.table(bookData);
            // console.log("link conole",import.meta.env.VITE_API_URL)
            // const { data } = console.log(data)
            reset();
            navigate("/books");
        } catch (err) {
            console.log(err);
        }
    };


    return (
        <div className="max-w-4xl mx-auto py-4">
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold">Add New Book</h1>
                <p className="text-sm text-[var(--muted)]">List a book in your library catalog</p>
            </div>

            <div className="clay-card is-static p-6 sm:p-8">
                <form onSubmit={handleSubmit(handleAddBook)} className="grid md:grid-cols-3 gap-6">
                    {/* LEFT: Image Upload */}
                    <div className="border-2 border-dashed border-[var(--text)] rounded-2xl bg-[var(--page)] flex flex-col items-center justify-center p-5 text-center space-y-3">
                        <p className="text-sm font-bold">Book Cover Image</p>

                        <input
                            type="file"
                            {...register("image", { required: "Book image is required" })}
                            className="clay-input text-xs"
                        />

                        {errors.image && (<p className="text-xs font-bold text-red-600">{errors.image.message}</p>)}
                    </div>

                    {/* RIGHT: Book Info */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Book Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter book name"
                                    {...register("name", { required: "Book name is required" })}
                                    className="clay-input"
                                />
                                {errors.name && (<p className="text-xs font-bold text-red-600 mt-1">{errors.name.message}</p>)}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Author Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter book author name"
                                    {...register("author", { required: "Book author name is required" })}
                                    className="clay-input"
                                />
                                {errors.author && (<p className="text-xs font-bold text-red-600 mt-1">{errors.author.message}</p>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Book Category</label>
                                <select
                                    defaultValue=""
                                    {...register("category", { required: "Book category is required" })}
                                    className="clay-input"
                                >
                                    <option value="" disabled>Select book category</option>
                                    <option value="romantic">Romantic</option>
                                    <option value="horror">Horror</option>
                                    <option value="fiction">Fiction</option>
                                    <option value="drama">Drama</option>
                                    <option value="history">History</option>
                                </select>
                                {errors.category && (<p className="text-xs font-bold text-red-600 mt-1">{errors.category.message}</p>)}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Status</label>
                                <select
                                    defaultValue="published"
                                    {...register("status", { required: "Status is required" })}
                                    className="clay-input"
                                >
                                    <option value="published">Published</option>
                                    <option value="unpublished">Unpublished</option>
                                </select>
                                {errors.status && (<p className="text-xs font-bold text-red-600 mt-1">{errors.status.message}</p>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-1.5">Price (৳)</label>
                                <input
                                    type="number"
                                    min={1}
                                    placeholder="Book Price"
                                    {...register("price", {
                                        required: "Price is required",
                                        min: { value: 1, message: "Minimum price is 1" }
                                    })}
                                    className="clay-input"
                                />
                                {errors.price && (<p className="text-xs font-bold text-red-600 mt-1">{errors.price.message}</p>)}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-1.5">Quantity</label>
                                <input
                                    type="number"
                                    min={1}
                                    placeholder="Available quantity"
                                    {...register("quantity", {
                                        required: "Quantity is required",
                                        min: { value: 1, message: "Minimum quantity is 1" }
                                    })}
                                    className="clay-input"
                                />
                                {errors.quantity && (<p className="text-xs font-bold text-red-600 mt-1">{errors.quantity.message}</p>)}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-1.5">Description</label>
                            <textarea
                                rows={4}
                                placeholder="Book description"
                                {...register("description", {
                                    required: "Description is required",
                                    minLength: {
                                        value: 20,
                                        message: "Description should be at least 20 characters"
                                    }
                                })}
                                className="clay-input min-h-[110px]"
                            ></textarea>
                            {errors.description && (<p className="text-xs font-bold text-red-600 mt-1">{errors.description.message}</p>)}
                        </div>

                        <div className="flex justify-end pt-2">
                            <button type="submit" className="clay-btn">
                                Upload Book
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
