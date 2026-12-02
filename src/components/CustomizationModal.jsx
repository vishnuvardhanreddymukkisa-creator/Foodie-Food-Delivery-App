import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";

const extras = [
  { id: "cheese", label: "Extra cheese", price: 30 },
  { id: "sauce", label: "Extra dip", price: 20 },
  { id: "topping", label: "Extra toppings", price: 25 }
];

export default function CustomizationModal({ food, onClose, onAdd }) {
  const [selected, setSelected] = useState([]);
  const [quantity, setQuantity] = useState(1);
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!food) return null;
  const extraTotal = extras.filter((extra) => selected.includes(extra.id)).reduce((sum, extra) => sum + extra.price, 0);
  const total = (food.price + extraTotal) * quantity;
  const toggle = (id) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="custom-modal" role="dialog" aria-modal="true" aria-labelledby="custom-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <img className="modal-food-image" src={food.image} alt="" />
        <div className="modal-body">
          <p className="eyebrow">MAKE IT YOURS</p>
          <h2 id="custom-title">{food.name}</h2>
          <p className="muted">{food.description}</p>
          <h3 className="option-title">Add something extra</h3>
          {extras.map((extra) => (
            <label className="extra-option" key={extra.id}>
              <span><input type="checkbox" checked={selected.includes(extra.id)} onChange={() => toggle(extra.id)} /> {extra.label}</span>
              <strong>+₹{extra.price}</strong>
            </label>
          ))}
          <div className="modal-bottom">
            <div className="quantity-control">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={15} /></button>
              <strong>{quantity}</strong>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity"><Plus size={15} /></button>
            </div>
            <button className="primary-button" onClick={() => onAdd(food, selected, quantity)}>Add • ₹{total}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
