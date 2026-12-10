import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import SocialLogin from '../../Components/SocialLogin';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../Hooks/useAuth';
import { toast } from 'react-toastify';
import { saveOrUpdateUser, uploadImage } from '../../utils';
import { 
    Mail, 
    Lock, 
    Eye, 
    EyeOff, 
    AlertCircle, 
    Loader2,
    UserPlus,
    Upload,
    User,
    CheckCircle
} from 'lucide-react';

const Register = () => {
    const { userRegister, updateUserProfile } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    
    const password = watch('password');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                toast.error('Image size should be less than 5MB');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRegister = async (data) => {
        const { name, email, password, image } = data;
        const imageFile = image?.[0];
        setIsLoading(true);

        try {
            // Create user account
            await userRegister(email, password);
            
            // Upload image if provided
            let imageUrl = null;
            if (imageFile) {
                imageUrl = await uploadImage(imageFile);
            }
            
            // Update user profile
            await updateUserProfile(name, imageUrl);
            
            // Save user to database
            await saveOrUpdateUser({ 
                email, 
                name, 
                image: imageUrl,
                createdAt: new Date()
            });

            toast.success('Account created successfully! Welcome to BookCourier');
            navigate('/');

        } catch (err) {
            console.error(err);
            let errorMessage = 'Registration failed. Please try again.';
            
            if (err.code === 'auth/email-already-in-use') {
                errorMessage = 'An account with this email already exists.';
            } else if (err.code === 'auth/weak-password') {
                errorMessage = 'Password is too weak. Please choose a stronger password.';
            } else if (err.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address format.';
            }
            
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <div className="icon-tile pink mx-auto">
                    <UserPlus size={24} strokeWidth={2} />
                </div>
                <h1 className="text-3xl font-bold">Create Account</h1>
                <p className="text-[var(--muted)] text-sm">
                    Join BookCourier and start your reading journey
                </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Full Name</label>
                    <div className="relative">
                        <User size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                            {...register("name", {
                                required: "Full name is required",
                                minLength: { value: 2, message: "Name must be at least 2 characters" },
                                maxLength: { value: 50, message: "Name must be less than 50 characters" }
                            })}
                            type="text"
                            placeholder="Enter your full name"
                            className="clay-input !pl-10"
                            disabled={isLoading}
                        />
                    </div>
                    {errors.name && (
                        <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold">
                            <AlertCircle size={14} />
                            {errors.name.message}
                        </div>
                    )}
                </div>

                {/* Profile Image Field */}
                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Profile Picture (Optional)</label>
                    <div className="flex items-center gap-4">
                        {imagePreview ? (
                            <img 
                                src={imagePreview} 
                                alt="Preview" 
                                className="w-14 h-14 rounded-2xl object-cover border-2 border-[var(--text)]"
                            />
                        ) : (
                            <div className="icon-tile lavender">
                                <User size={20} strokeWidth={2} />
                            </div>
                        )}
                        <div className="flex-1">
                            <input
                                {...register("image")}
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                                id="image-upload"
                                disabled={isLoading}
                            />
                            <label htmlFor="image-upload" className="clay-btn plain sm">
                                <Upload size={15} strokeWidth={2} />
                                Choose Image
                            </label>
                            <p className="text-xs text-[var(--muted)] mt-1">Max 5MB, JPG/PNG</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Email Address</label>
                    <div className="relative">
                        <Mail size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                            {...register("email", {
                                required: "Email is required",
                                pattern: { value: emailRegex, message: "Please enter a valid email address" }
                            })}
                            type="email"
                            placeholder="Enter your email"
                            className="clay-input !pl-10"
                            disabled={isLoading}
                        />
                    </div>
                    {errors.email && (
                        <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold">
                            <AlertCircle size={14} />
                            {errors.email.message}
                        </div>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Password</label>
                    <div className="relative">
                        <Lock size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                            {...register("password", {
                                required: "Password is required",
                                pattern: {
                                    value: passwordRegex,
                                    message: "Password must contain at least 6 characters, including uppercase, lowercase, number, and special character"
                                }
                            })}
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a strong password"
                            className="clay-input !pl-10 !pr-11"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--muted)] cursor-pointer"
                            disabled={isLoading}
                        >
                            {showPassword ? <EyeOff size={18} strokeWidth={2} /> : <Eye size={18} strokeWidth={2} />}
                        </button>
                    </div>
                    {errors.password && (
                        <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold">
                            <AlertCircle size={14} />
                            {errors.password.message}
                        </div>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Confirm Password</label>
                    <div className="relative">
                        <Lock size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                            {...register("confirmPassword", {
                                required: "Please confirm your password",
                                validate: value => value === password || "Passwords do not match"
                            })}
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm your password"
                            className="clay-input !pl-10 !pr-11"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--muted)] cursor-pointer"
                            disabled={isLoading}
                        >
                            {showConfirmPassword ? <EyeOff size={18} strokeWidth={2} /> : <Eye size={18} strokeWidth={2} />}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold">
                            <AlertCircle size={14} />
                            {errors.confirmPassword.message}
                        </div>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label className="flex items-start gap-2.5 text-sm text-[var(--muted)] cursor-pointer">
                        <input
                            {...register("terms", { required: "You must accept the terms and conditions" })}
                            type="checkbox"
                            className="mt-1 w-4 h-4 accent-[#22c55e]"
                            disabled={isLoading}
                        />
                        <span>
                            I agree to the{' '}
                            <Link to="/terms-of-service" className="text-[var(--text)] underline font-bold">
                                Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link to="/privacy-policy" className="text-[var(--text)] underline font-bold">
                                Privacy Policy
                            </Link>
                        </span>
                    </label>
                    {errors.terms && (
                        <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold">
                            <AlertCircle size={14} />
                            {errors.terms.message}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isLoading || isSubmitting}
                    className="clay-btn w-full"
                >
                    {isLoading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            Creating account...
                        </>
                    ) : (
                        <>
                            <CheckCircle size={18} strokeWidth={2} />
                            Create Account
                        </>
                    )}
                </button>
            </form>

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#e2e8f0]" />
                </div>
                <div className="relative flex justify-center text-xs font-bold">
                    <span className="px-3 bg-white text-[var(--muted)]">Or continue with</span>
                </div>
            </div>

            <SocialLogin />

            <div className="text-center text-sm text-[var(--muted)]">
                Already have an account?{' '}
                <Link to="/login" className="text-[var(--text)] underline font-bold">
                    Sign in
                </Link>
            </div>
        </div>
    );
};

export default Register;