const ImpactStats = () => {
    const items = [
        { label: "Books Delivered", val: "12,500+", bg: "var(--tint-accent)" },
        { label: "Active Librarians", val: "450+", bg: "var(--tint-secondary)" },
        { label: "Happy Readers", val: "8,200+", bg: "var(--tint-primary)" },
        { label: "Average Delivery", val: "18 Hours", bg: "var(--tint-secondary)" },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, i) => (
                <div key={i} className="clay-card is-static p-6 text-center" style={{ background: item.bg }}>
                    <h4 className="font-title text-3xl md:text-4xl font-bold mb-1">{item.val}</h4>
                    <p className="text-xs uppercase tracking-wider font-bold text-[var(--muted)]">{item.label}</p>
                </div>
            ))}
        </div>
    );
};

export default ImpactStats;