import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CategoryNav from "./components/CategoryNav.jsx";
import RestaurantCard from "./components/RestaurantCard.jsx";
import FoodCard from "./components/FoodCard.jsx";
import CustomizationModal from "./components/CustomizationModal.jsx";
import Cart from "./components/Cart.jsx";
import OrderTracker from "./components/OrderTracker.jsx";
import Checkout from "./pages/Checkout.jsx";
import { foods, categories } from "./data/foods.js";
import { restaurants } from "./data/restaurants.js";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [customizing, setCustomizing] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [order, setOrder] = useState(null);

  const filteredFoods = useMemo(() => foods.filter((food) => {
    const matchesCategory = category === "All" || food.category === category;
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [food.name, food.category, food.restaurant, food.description].some((value) => value.toLowerCase().includes(term));
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const addToCart = (food, selected = [], quantity = 1) => {
    const customizations = ["cheese", "sauce", "topping"].filter((id) => selected.includes(id)).map((id) => ({ cheese: "Extra cheese", sauce: "Extra dip", topping: "Extra toppings" }[id]));
    const extraPrice = selected.reduce((sum, id) => sum + ({ cheese: 30, sauce: 20, topping: 25 }[id] || 0), 0);
    const cartId = `${food.id}-${[...selected].sort().join("-") || "regular"}`;
    setCart((current) => {
      const existing = current.find((item) => item.cartId === cartId);
      if (existing) return current.map((item) => item.cartId === cartId ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { ...food, cartId, customizations, unitPrice: food.price + extraPrice, quantity }];
    });
    setCustomizing(null);
  };

  const changeQuantity = (cartId, amount) => setCart((current) => current.map((item) => item.cartId === cartId ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  const removeItem = (cartId) => setCart((current) => current.filter((item) => item.cartId !== cartId));
  const startCheckout = () => { setCartOpen(false); setPage("checkout"); window.scrollTo(0, 0); };
  const placeOrder = (details) => {
    const newOrder = { id: Math.floor(100000 + Math.random() * 900000), total: subtotal + (subtotal >= 499 ? 0 : 35), details, stage: 0 };
    setOrder(newOrder); setCart([]); setPage("tracking"); window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (page !== "tracking" || !order || order.stage >= 3) return;
    const timer = window.setTimeout(() => setOrder((current) => current ? { ...current, stage: Math.min(3, current.stage + 1) } : current), 5000);
    return () => window.clearTimeout(timer);
  }, [page, order]);

  const goHome = () => { setPage("home"); setCartOpen(false); window.scrollTo(0, 0); };

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      {page === "home" && (
        <main id="home">
          <section className="hero">
            <div className="hero-content">
              <span className="hero-kicker"><Sparkles size={15} /> GOOD FOOD, GOOD MOOD</span>
              <h1>Delicious food,<br /><em>delivered</em> with love.</h1>
              <p>Discover the best local flavours and get your favourites delivered fresh to your door.</p>
              <a className="hero-button" href="#menu">Explore food <ArrowRight size={17} /></a>
              <div className="hero-trust"><span><CheckCircle2 size={15} /> Freshly prepared</span><span><Truck size={15} /> Fast delivery</span></div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1100&q=90" alt="A fresh, colourful meal bowl" /></div>
              <div className="floating-note"><span className="note-icon">★</span><div><strong>4.9/5</strong><small>Loved by foodies</small></div></div>
              <div className="hero-sticker">Made<br />with ♥</div>
            </div>
          </section>

          <section className="benefits page-container">
            <div><span className="benefit-icon"><Truck /></span><div><strong>Quick delivery</strong><small>At your doorstep in no time</small></div></div>
            <div><span className="benefit-icon"><ShieldCheck /></span><div><strong>Quality assured</strong><small>Fresh ingredients, always</small></div></div>
            <div><span className="benefit-icon"><MapPin /></span><div><strong>Local favourites</strong><small>Great food from nearby</small></div></div>
          </section>

          <section className="section page-container" id="restaurants">
            <div className="section-heading"><div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>Popular restaurants</h2><p className="section-subtitle">A few local favourites worth trying.</p></div><a className="subtle-link" href="#menu">View dishes <ArrowRight size={15} /></a></div>
            <div className="restaurant-grid">{restaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div>
          </section>

          <section className="section menu-section" id="menu">
            <div className="page-container">
              <div className="section-heading menu-heading"><div><p className="eyebrow">WHAT ARE YOU CRAVING?</p><h2>Explore our menu</h2><p className="section-subtitle">Find your next favourite bite.</p></div><SearchBar value={search} onChange={setSearch} /></div>
              <CategoryNav categories={categories} active={category} onSelect={setCategory} />
              <div className="food-grid">
                {filteredFoods.map((food) => <FoodCard key={food.id} food={food} onCustomize={setCustomizing} />)}
              </div>
              {filteredFoods.length === 0 && <div className="no-results"><span>🍽️</span><h3>No dishes found</h3><p>Try another search or choose a different category.</p><button className="text-button" onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</button></div>}
            </div>
          </section>
          <footer className="footer"><div className="page-container footer-inner"><a className="brand" href="#home">food<span>ie.</span></a><p>Good food. Good mood. Delivered.</p><small>© {new Date().getFullYear()} Foodie Demo. Made for learning.</small></div></footer>
        </main>
      )}
      {page === "checkout" && <Checkout total={subtotal + (subtotal >= 499 ? 0 : 35)} onPlaceOrder={placeOrder} onBack={() => { setPage("home"); setCartOpen(true); }} />}
      {page === "tracking" && <OrderTracker order={order} onBack={goHome} />}
      {customizing && <CustomizationModal food={customizing} onClose={() => setCustomizing(null)} onAdd={addToCart} />}
      {cartOpen && <Cart items={cart} subtotal={subtotal} onChangeQuantity={changeQuantity} onRemove={removeItem} onCheckout={startCheckout} onClose={() => setCartOpen(false)} />}
    </>
  );
}
