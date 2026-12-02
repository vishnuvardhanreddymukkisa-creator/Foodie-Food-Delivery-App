import { ShoppingBag, Utensils } from "lucide-react";

export default function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Foodie home">
        <span className="brand-mark"><Utensils size={20} /></span>
        food<span>ie.</span>
      </a>
      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#restaurants">Restaurants</a>
        <a href="#menu">Explore menu</a>
      </nav>
      <button className="cart-nav" onClick={onCartClick}>
        <ShoppingBag size={18} /> My Cart <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}
