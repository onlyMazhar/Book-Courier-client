import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../Hooks/useAuth';
import { Copy } from 'lucide-react';

const MyInvoices = () => {
    const { user } = useAuth()
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;

        fetch(`${import.meta.env.VITE_API_URL}/my-invoices?email=${user.email}`)
            .then(res => res.json())
            .then(data => {
                setInvoices(data);
                console.log(data,"from my invoice")
                setLoading(false);
            });
    }, [user]);

    // console.log(data)

    if (loading) {
        return (
            <div className="dashboard-page">
                <p className="text-center mt-10 font-bold text-[var(--muted)]">Loading invoices...</p>
            </div>
        );
    }

    if (!invoices.length) {
        return (
            <div className="dashboard-page">
                <div className="clay-card is-static max-w-md mx-auto mt-10 p-8 text-center">
                    <p className="font-bold text-lg">No payments found</p>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Invoices</h1>
                <p className="text-sm text-[var(--muted)] mt-1">Manage and track your recent transactions.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {invoices.map((invoice) => (
                    <div key={invoice._id} className="clay-card is-static p-6 flex flex-col gap-4">
                        <div className="flex justify-between items-start gap-2">
                            {invoice.name && (
                                <div className="min-w-0">
                                    <h3 className="text-lg font-bold truncate">{invoice.name}</h3>
                                    <p className="text-xs text-[var(--muted)] truncate">{invoice.writtenBy}</p>
                                </div>
                            )}
                            <span className={`pill text-xs ${invoice.status === 'Paid' ? '' : 'secondary'}`}>
                                {invoice.status}
                            </span>
                        </div>

                        <div>
                            <span className="text-[11px] uppercase font-bold text-[var(--muted)]">Transaction ID</span>
                            <code className="flex gap-2 items-center text-xs font-mono mt-1 break-all">
                                #{invoice.transactionId} <Copy className="shrink-0 cursor-pointer" size={13} strokeWidth={2} />
                            </code>
                        </div>

                        <div className="pt-3 border-t border-[var(--border-subtle)] flex justify-between items-end mt-auto">
                            <div>
                                <p className="text-[11px] text-[var(--muted)] uppercase font-bold">Total Amount</p>
                                <p className="font-title text-2xl font-bold">৳{invoice.price.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[11px] text-[var(--muted)] font-bold">Issued</p>
                                <p className="text-xs font-bold">
                                    {new Date(invoice.createdAt || invoice._id).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyInvoices;