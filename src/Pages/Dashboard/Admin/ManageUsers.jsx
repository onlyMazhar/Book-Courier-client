import React from 'react';
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { toast } from 'react-toastify';
import { ShieldCheck, BookOpen, User as UserIcon, Users, Crown, Settings } from 'lucide-react';
import { useAuth } from '../../../Hooks/useAuth';

const ManageUsers = () => {
    const axiosSecure = useAxiosSecure();
    const { user: authUser } = useAuth();

    const { data: users = [], refetch, isLoading } = useQuery({
        queryKey: ['admin-users'],
        queryFn: async () => {
            const { data } = await axiosSecure.get('/admin/users');
            return data;
        }
    });

    const updateRole = async (id, role) => {
        try {
            await axiosSecure.patch(`/admin/user/role/${id}`, { role });
            toast.success(`Role updated to ${role}`);
            refetch();
        } catch {
            toast.error("Failed to update role");
        }
    };

    // Filter out users with empty emails (as per your original logic)
    const validUsers = users.filter(u => u.email !== '');

    const getRolePillClass = (role) => {
        switch (role) {
            case 'admin': return 'accent';
            case 'librarian': return 'secondary';
            default: return 'primary';
        }
    };

    const getRoleIcon = (role) => {
        switch (role) {
            case 'admin': return <Crown size={14} strokeWidth={2} />;
            case 'librarian': return <BookOpen size={14} strokeWidth={2} />;
            default: return <UserIcon size={14} strokeWidth={2} />;
        }
    };

    if (isLoading) return (
        <div className="flex flex-col justify-center items-center min-h-[50vh] gap-3">
            <div className="icon-tile secondary animate-pulse">
                <Users size={24} strokeWidth={2} />
            </div>
            <p className="font-bold text-[var(--muted)]">Loading user directory...</p>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <span className="pill accent mb-2">Admin Control</span>
                    <h1 className="text-2xl sm:text-3xl font-bold">User Management</h1>
                    <p className="text-sm text-[var(--muted)] mt-1">Control permissions and assign roles to platform members</p>
                </div>
                <div className="clay-card is-static px-5 py-4 flex items-center gap-3 self-start">
                    <div className="icon-tile primary">
                        <Users size={22} strokeWidth={2} />
                    </div>
                    <div>
                        <p className="font-title text-2xl font-bold">{validUsers.length}</p>
                        <p className="text-xs font-bold text-[var(--muted)]">Total Users</p>
                    </div>
                </div>
            </div>

            {/* Role Summary Stat Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="clay-card is-static p-5 flex items-center gap-4">
                    <div className="icon-tile accent"><Crown size={22} strokeWidth={2} /></div>
                    <div>
                        <p className="font-title text-2xl font-bold">{validUsers.filter(u => u.role === 'admin').length}</p>
                        <p className="text-xs font-bold text-[var(--muted)]">Admins</p>
                    </div>
                </div>
                <div className="clay-card is-static p-5 flex items-center gap-4">
                    <div className="icon-tile secondary"><BookOpen size={22} strokeWidth={2} /></div>
                    <div>
                        <p className="font-title text-2xl font-bold">{validUsers.filter(u => u.role === 'librarian').length}</p>
                        <p className="text-xs font-bold text-[var(--muted)]">Librarians</p>
                    </div>
                </div>
                <div className="clay-card is-static p-5 flex items-center gap-4">
                    <div className="icon-tile primary"><UserIcon size={22} strokeWidth={2} /></div>
                    <div>
                        <p className="font-title text-2xl font-bold">{validUsers.filter(u => u.role === 'user').length}</p>
                        <p className="text-xs font-bold text-[var(--muted)]">Users</p>
                    </div>
                </div>
            </div>

            {/* Users Table in Static Clay Card */}
            {validUsers.length > 0 ? (
                <div className="clay-card is-static overflow-hidden">
                    <div className="clay-table-wrap">
                        <table className="clay-table">
                            <thead>
                                <tr>
                                    <th>Member</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {validUsers.map(user => (
                                    <tr key={user._id}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={user.image || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name) + "&background=random"}
                                                    alt={user.name}
                                                    className="w-11 h-11 rounded-xl object-cover border-2 border-[var(--line)] shrink-0"
                                                />
                                                <div className="min-w-0">
                                                    <p className="font-bold text-sm truncate">
                                                        {user.name} {authUser.email === user.email && <span className="pill plain text-[11px] ml-1">You</span>}
                                                    </p>
                                                    <p className="text-xs text-[var(--muted)] truncate">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`pill text-xs ${getRolePillClass(user.role)}`}>
                                                {getRoleIcon(user.role)}
                                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    disabled={user.role === 'admin'}
                                                    onClick={() => updateRole(user._id, 'admin')}
                                                    className="clay-btn tint-accent sm"
                                                >
                                                    <Crown size={14} strokeWidth={2} />
                                                    {user.role === 'admin' ? 'Admin' : 'Make Admin'}
                                                </button>
                                                <button
                                                    disabled={user.role === 'librarian' || authUser.email === user.email}
                                                    onClick={() => updateRole(user._id, 'librarian')}
                                                    className="clay-btn secondary sm"
                                                >
                                                    <BookOpen size={14} strokeWidth={2} />
                                                    {user.role === 'librarian' ? 'Librarian' : 'Make Librarian'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="clay-card is-static p-10 text-center space-y-2">
                    <div className="icon-tile secondary mx-auto"><Users size={24} strokeWidth={2} /></div>
                    <h3 className="text-xl font-bold">No users found</h3>
                    <p className="text-sm text-[var(--muted)]">No users have registered yet.</p>
                </div>
            )}
        </div>
    );
};

export default ManageUsers;