export default function CategoryNav({ categories, active, onSelect }) {
  return (
    <div className="category-list" aria-label="Food categories">
      {categories.map((category) => (
        <button key={category} className={`category-pill ${active === category ? "active" : ""}`} onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
