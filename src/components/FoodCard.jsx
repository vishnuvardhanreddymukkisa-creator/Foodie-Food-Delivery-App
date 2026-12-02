import { Clock3, Plus, Star } from "lucide-react";

export default function FoodCard({ food, onCustomize }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={food.image} alt={food.name} loading="lazy" />
        {food.tag && <span className="food-tag">{food.tag}</span>}
      </div>
      <div className="food-content">
        <div className="food-heading"><h3>{food.name}</h3><span className="rating"><Star size={13} fill="currentColor" /> {food.rating}</span></div>
        <p className="food-description">{food.description}</p>
        <div className="food-meta"><span><Clock3 size={14} /> {food.time}</span><strong>₹{food.price}</strong></div>
        <button className="add-button" onClick={() => onCustomize(food)}><Plus size={16} /> Add</button>
      </div>
    </article>
  );
}
