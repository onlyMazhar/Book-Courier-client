import React from "react";
import { Star } from "lucide-react";

const Testimonials = () => {
  // Sample community testimonials — replace with verified reviews before launch
  const reviews = [
    { name: "Ariful Islam", role: "Avid Reader", initial: "A", tile: "accent", text: "The 24-hour delivery is real! I ordered a book at night and it was at my door by noon." },
    { name: "Sarah Khan", role: "Student", initial: "S", tile: "secondary", text: "As a student, finding rare books in local libraries used to be hard. Book Courier fixed that." },
    { name: "Nabil Ahmed", role: "Librarian", initial: "N", tile: "primary", text: "Earning while sharing my personal collection has been a great experience. Very smooth platform." }
  ];

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span className="pill accent">Community Reviews</span>
        <h2 className="text-3xl md:text-4xl font-bold">What Our Community Says</h2>
        <p className="text-[var(--muted)]">Sample reader stories from our Dhaka library network.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {reviews.map((rev, i) => (
          <div key={i} className="clay-card is-static p-6 flex flex-col gap-5">
            <div className="flex gap-1" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, starIdx) => (
                <Star key={starIdx} size={18} strokeWidth={2} fill="var(--accent)" color="var(--line)" />
              ))}
            </div>

            <p className="text-sm leading-relaxed text-[var(--text)] grow">
              "{rev.text}"
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className={`icon-tile sm font-title font-bold text-lg ${rev.tile}`}>
                {rev.initial}
              </div>
              <div>
                <h4 className="font-bold text-base leading-tight">{rev.name}</h4>
                <p className="text-xs font-semibold text-[var(--muted)]">{rev.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;