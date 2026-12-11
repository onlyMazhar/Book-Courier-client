import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../../Hooks/useAuth";
import { CircleUserRound, UserRoundPen, Save, X, Loader2 } from "lucide-react";
import useRole from "../../../Hooks/useRole";
import { uploadImage } from "../../../utils";
import { toast } from "react-toastify";

const Profile = () => {
    const { user, loading, updateUserProfile } = useAuth();
    const [role, isRoleLoading] = useRole();
    const [isEditing, setIsEditing] = useState(false);

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            name: user?.displayName || ""
        }
    });

    const onSubmit = async (data) => {
        try {
            const name = data.name;
            const imageFile = data.image?.[0];
            let imageUrl = user?.photoURL; // Default to existing photo

            // 1. If a new image is selected, upload it
            if (imageFile) {
                imageUrl = await uploadImage(imageFile);
            }

            // 2. Update Firebase Profile
            await updateUserProfile(name, imageUrl);

            // 3. Optional: If you sync users to your own DB
            // await saveOrUpdateUser({ email: user.email, name, image: imageUrl });

            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (error) {
            toast.error("Failed to update profile");
            console.error(error);
        }
    };

    if (loading || isRoleLoading) {
        return (
            <div className="dashboard-center">
                <div className="m-auto w-full max-w-lg py-4">
                    <div className="clay-card is-static h-80 animate-pulse bg-[var(--skeleton)]" />
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-center">
            <div className="m-auto w-full max-w-lg py-4">
                <div className="clay-card is-static overflow-hidden">
                {!isEditing ? (
                    <div className="p-8 flex flex-col items-center text-center space-y-4">
                        <div className="w-28 h-28 rounded-2xl border-[3px] border-[var(--line)] overflow-hidden bg-[var(--page)] flex items-center justify-center">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" />
                            ) : (
                                <CircleUserRound size={56} strokeWidth={2} />
                            )}
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold">{user?.displayName}</h2>
                            <p className="text-sm text-[var(--muted)]">{user?.email}</p>
                        </div>

                        <button onClick={() => setIsEditing(true)} className="clay-btn sm">
                            <UserRoundPen size={16} strokeWidth={2} /> Edit Profile
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-4">
                        <h2 className="text-2xl font-bold text-center">Update Profile</h2>

                        <div>
                            <label className="block text-sm font-bold mb-1.5">Display Name</label>
                            <input
                                {...register("name", { required: "Name is required" })}
                                type="text"
                                className="clay-input"
                            />
                            {errors.name && <p className="field-error mt-1">{errors.name.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-1.5">New Profile Picture</label>
                            <input
                                {...register("image")}
                                type="file"
                                accept="image/*"
                                className="clay-input"
                            />
                            <p className="text-xs mt-1 text-[var(--muted)]">Current photo remains if no file is chosen.</p>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button type="submit" disabled={isSubmitting} className="clay-btn flex-1">
                                {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} strokeWidth={2} />}
                                Save Changes
                            </button>
                            <button type="button" onClick={() => setIsEditing(false)} className="clay-btn plain">
                                <X size={18} strokeWidth={2} /> Cancel
                            </button>
                        </div>
                    </form>
                )}
                <div className="p-4 border-t-2 border-[var(--line)] text-center flex items-center justify-center gap-2" style={{ background: 'var(--tint-secondary)' }}>
                    <span className="font-bold text-sm">Role:</span>
                    <span className="pill plain text-xs uppercase">{role}</span>
                </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;