import { useState } from "react";
import { ArrowLeft, MapPin, CreditCard } from "lucide-react";

export default function Checkout({ total, onPlaceOrder, onBack }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "Cash on delivery" });
  const [error, setError] = useState("");
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event) => {
    event.preventDefault();
    if (!/^\d{10}$/.test(form.phone)) return setError("Enter a valid 10-digit mobile number.");
    setError("");
    onPlaceOrder(form);
  };
  return (
    <main className="checkout-page page-container">
      <button className="text-button" onClick={onBack}><ArrowLeft size={16} /> Back to cart</button>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <p className="eyebrow">ALMOST THERE</p><h1>Delivery details</h1>
          <label>Full name<input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter your name" /></label>
          <label>Mobile number<input required inputMode="numeric" maxLength="10" value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" /></label>
          <label>Delivery address<textarea required rows="3" value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="House / street / area / city" /></label>
          <h3 className="payment-heading"><CreditCard size={18} /> Payment method</h3>
          <label className="payment-option"><input type="radio" name="payment" checked={form.payment === "Cash on delivery"} onChange={() => update("payment", "Cash on delivery")} /> Cash on delivery</label>
          <label className="payment-option"><input type="radio" name="payment" checked={form.payment === "Demo online payment"} onChange={() => update("payment", "Demo online payment")} /> Online payment (demo only)</label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button full-button" type="submit">Place order • ₹{total}</button>
        </form>
        <aside className="checkout-summary"><h2>Order summary</h2><div className="summary-row"><span>Delivery</span><span>To your address</span></div><div className="summary-row"><span>Payment</span><span>{form.payment}</span></div><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><p className="muted"><MapPin size={15} /> Delivery details are used for this demo only.</p></aside>
      </div>
    </main>
  );
}
