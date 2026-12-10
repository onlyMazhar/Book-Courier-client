import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../../../Hooks/useAuth';
import BooksTabel from './BooksTabel';


const MyBooks = () => {
    const { user } = useAuth()
    const { data: myBooks = [], refetch } = useQuery({
        queryKey: ['my-books', user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/my-books?email=${user.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });
    

    // console.log('From my-books?email API====================', myBooks)


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">My Books</h1>
                <p className="text-sm text-[var(--muted)]">Manage availability and details of your listed books</p>
            </div>

            <div className="clay-card is-static overflow-hidden">
                <div className="clay-table-wrap">
                    <table className="clay-table">
                        <thead>
                            <tr>
                                <th>Book</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {myBooks.map(Book => (
                                <BooksTabel
                                    key={Book._id}
                                    Book={Book}
                                    refetch={refetch}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyBooks;



