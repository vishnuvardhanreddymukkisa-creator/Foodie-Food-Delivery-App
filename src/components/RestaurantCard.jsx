import { Clock3, Star } from "lucide-react";

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <div className="restaurant-image-wrap">
        <img src={restaurant.image} alt={restaurant.name} loading="lazy" />
        {restaurant.offer && <span className="offer-tag">{restaurant.offer}</span>}
      </div>
      <div className="restaurant-info">
        <div className="restaurant-title"><h3>{restaurant.name}</h3><span className="rating"><Star size={14} fill="currentColor" /> {restaurant.rating}</span></div>
        <p>{restaurant.cuisine}</p>
        <div className="restaurant-meta"><span><Clock3 size={14} /> {restaurant.time}</span><span>{restaurant.price}</span></div>
      </div>
    </article>
  );
}
