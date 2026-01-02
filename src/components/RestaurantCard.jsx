

export default function RestaurantCard({
    image = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    name,
    location,
    offers,
    category,
    rating,
    price,
    variant = "large",
}) {

    function randomColorClass() {
        const classes = [
            "bg-red-100",
            "bg-orange-100",
            "bg-amber-100",
            "bg-yellow-100",
            "bg-lime-100",
            "bg-green-100",
            "bg-emerald-100",
            "bg-teal-100",
            "bg-cyan-100",
            "bg-sky-100",
            "bg-blue-100",
            "bg-indigo-100",
            "bg-violet-100",
            "bg-purple-100",
            "bg-fuchsia-100",
            "bg-pink-100",
            "bg-rose-100"
        ];

        return classes[Math.floor(Math.random() * classes.length)];
    }
    return (
        <div className={`${variant === "small" ? "w-full" : "w-full"} min-w-40 min-h-50  ${randomColorClass()} rounded-2xl`}>
            <div className="rounded-2xl overflow-hidden bg-green">
                <div
                    className={`${variant === "small" ? "h-40" : "h-48"
                        } bg-gray-200 overflow-hidden flex items-center justify-center`}
                >
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className={`${variant === "small" ? "p-3" : "p-4"}`}>
                    <h3
                        className={`font-semibold text-brand-dark ${variant === "small" ? "text-sm" : "text-base"
                            }`}
                    >
                        {name}
                    </h3>
                    {category && (
                        <p className="text-xs text-brand-muted mt-1">{category}</p>
                    )}
                    <p className="text-xs text-brand-muted mt-1">{location}</p>

                    {variant === "large" && (
                        <div className="mt-4 space-y-3">
                            {offers && (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-orange-500">🏷️</span>
                                    <span className="text-xs text-orange-500">{offers}</span>
                                </div>
                            )}

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    {rating && (
                                        <>
                                            <span className="text-xs font-semibold text-brand-dark">
                                                ★ {rating}
                                            </span>
                                            <span className="text-xs text-brand-muted">
                                                Popularity
                                            </span>
                                        </>
                                    )}
                                </div>
                                {price && (
                                    <span className="text-xs font-semibold text-brand-dark">
                                        ${price}
                                    </span>
                                )}
                            </div>

                            {price && (
                                <p className="text-xs text-brand-muted">Cost for two</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
