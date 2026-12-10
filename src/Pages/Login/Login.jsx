import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../../Components/SocialLogin';
import { useAuth } from '../../Hooks/useAuth';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { saveOrUpdateUser } from '../../utils';
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    AlertCircle,
    Loader2,
    User,
    ArrowRight
} from 'lucide-react';

const Login = () => {
    const { userLogin } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        register,
        setValue,
        formState: { errors, isSubmitting }
    } = useForm();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleLogin = async (data) => {
        const { email, password } = data;
        setIsLoading(true);

        try {
            const result = await userLogin(email, password);
            const user = result.user;

            await saveOrUpdateUser({
                email: user.email,
                name: user.displayName,
                image: user.photoURL,
            });

            toast.success('Welcome back! Login successful');
            const redirectTo = location.state?.from?.pathname || (typeof location.state === 'string' ? location.state : '/');
            navigate(redirectTo);

        } catch (err) {
            console.error(err);
            let errorMessage = 'Login failed. Please try again.';

            if (err.code === 'auth/user-not-found') {
                errorMessage = 'No account found with this email address.';
            } else if (err.code === 'auth/wrong-password') {
                errorMessage = 'Incorrect password. Please try again.';
            } else if (err.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address format.';
            } else if (err.code === 'auth/too-many-requests') {
                errorMessage = 'Too many failed attempts. Please try again later.';
            }

            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoLogin = () => {
        setValue('email', 'admiral@genrl.aladeen');
        setValue('password', '@Ladin01');
        toast.info('Demo credentials filled. Click Login to continue.');
    };

    return (
        <div className="w-full space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <div className="icon-tile mint mx-auto">
                    <User size={24} strokeWidth={2} />
                </div>
                <h1 className="text-3xl font-bold">Welcome Back</h1>
                <p className="text-[var(--muted)] text-sm">
                    Sign in to your BookCourier account
                </p>
            </div>

            {/* Demo Login Button */}
            <button
                type="button"
                onClick={handleDemoLogin}
                className="clay-btn secondary sm w-full"
            >
                <ArrowRight size={16} strokeWidth={2} />
                Try Demo Account
            </button>

            {/* Login Form */}
            <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
                <div className="space-y-1.5">
                    <label className="block text-sm font-bold">Email Address</label>
                    <div className="relative">
                        <Mail size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: emailRegex,
                                    message: "Please enter a valid email address"
                                }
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
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            })}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="clay-input !pl-10 !pr-11"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--muted)] cursor-pointer"
                            disabled={isLoading}
                            aria-label="Toggle password visibility"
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

                <button
                    type="submit"
                    disabled={isLoading || isSubmitting}
                    className="clay-btn w-full"
                >
                    {isLoading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            Signing in...
                        </>
                    ) : (
                        'Sign In'
                    )}
                </button>
            </form>

            {/* Divider */}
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
                Don't have an account?{' '}
                <Link to="/register" state={location.state} className="text-[var(--text)] underline font-bold">
                    Create account
                </Link>
            </div>
        </div>
    );
};

export default Login;