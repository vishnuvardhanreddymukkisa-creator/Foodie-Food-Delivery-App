import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

export default function Cart({ items, onChangeQuantity, onRemove, onCheckout, onClose, subtotal }) {
  const delivery = items.length ? (subtotal >= 499 ? 0 : 35) : 0;
  return (
    <div className="drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="cart-drawer" aria-label="Shopping cart">
        <div className="drawer-header"><div><p className="eyebrow">YOUR ORDER</p><h2>Your cart</h2></div><button className="icon-button" onClick={onClose} aria-label="Close cart"><X /></button></div>
        {!items.length ? <div className="empty-cart"><span><ShoppingBag size={32} /></span><h3>Your cart is empty</h3><p>Add something delicious from the menu.</p><button className="primary-button" onClick={onClose}>Explore menu</button></div> :
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.cartId}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-main"><h3>{item.name}</h3><p>{item.customizations.length ? item.customizations.join(", ") : "Regular"}</p><strong>₹{item.unitPrice * item.quantity}</strong></div>
                  <div className="cart-item-actions">
                    <div className="quantity-control small"><button onClick={() => onChangeQuantity(item.cartId, -1)} aria-label="Decrease"><Minus size={13} /></button><strong>{item.quantity}</strong><button onClick={() => onChangeQuantity(item.cartId, 1)} aria-label="Increase"><Plus size={13} /></button></div>
                    <button className="remove-button" onClick={() => onRemove(item.cartId)} aria-label="Remove item"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bill">
              <div><span>Item total</span><span>₹{subtotal}</span></div>
              <div><span>Delivery fee</span><span>{delivery ? `₹${delivery}` : "FREE"}</span></div>
              <div className="bill-total"><strong>To pay</strong><strong>₹{subtotal + delivery}</strong></div>
              <button className="primary-button checkout-button" onClick={() => onCheckout(subtotal + delivery)}>Proceed to checkout</button>
            </div>
          </>
        }
      </aside>
    </div>
  );
}
