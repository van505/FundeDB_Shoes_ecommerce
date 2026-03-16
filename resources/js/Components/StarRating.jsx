export default function StarRating({ rating = 0, max = 5, size = 'md' }) {
    return (
        <div className={`rf-stars rf-stars--${size}`} aria-label={`${rating} out of ${max} stars`}>
            {Array.from({ length: max }, (_, i) => (
                <span
                    key={i}
                    className={`rf-star ${i < rating ? 'rf-star--filled' : 'rf-star--empty'}`}
                >
                    ★
                </span>
            ))}
        </div>
    );
}
