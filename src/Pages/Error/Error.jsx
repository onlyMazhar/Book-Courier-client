
import { Search, ArrowLeft, HomeIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";

export default function NotFound404() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--page)] px-4 py-12">
            <div className="clay-card is-static max-w-lg w-full p-8 sm:p-10 text-center space-y-5">
                <span className="pill accent">Error 404</span>

                <h1 className="text-6xl font-bold">404</h1>

                <h2 className="text-2xl font-bold">Page Not Found</h2>

                <p className="text-[var(--muted)] leading-relaxed">
                    The page you're looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button onClick={() => navigate(-1)} className="clay-btn plain sm">
                        <ArrowLeft size={16} strokeWidth={2} />
                        Go Back
                    </button>
                    <Link to="/" className="clay-btn sm">
                        <HomeIcon size={16} strokeWidth={2} />
                        Back to Home
                    </Link>
                </div>
            </div>

            <p className="mt-6 text-sm text-[var(--muted)] font-semibold text-center">
                BookCourier • Delivering Knowledge With Ease
            </p>
        </div>
    );
}
