
function CategoryCard({ category, selected, onSelect }) {
    return (
        <button
            className={`category-card ${selected ? "selected" : ""}`}
            onClick={() => onSelect(category.name)}
            aria-pressed={selected}
        >
            <div className="category-icon">
                {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <span>
                {category.questions} Questions →
            </span>

            {selected && (
                <div className="selected-label">
                    ✓ Selected
                </div>
            )}
        </button>
    );
}

export default CategoryCard;
