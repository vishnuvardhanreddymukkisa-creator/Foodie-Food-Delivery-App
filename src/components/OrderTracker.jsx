import { Check, Bike, ChefHat, PackageCheck } from "lucide-react";

const stages = [
  { title: "Order placed", detail: "We have received your order", icon: Check },
  { title: "Preparing your food", detail: "The kitchen is preparing your meal", icon: ChefHat },
  { title: "Out for delivery", detail: "Your delivery partner is on the way", icon: Bike },
  { title: "Delivered", detail: "Enjoy your delicious meal!", icon: PackageCheck }
];

export default function OrderTracker({ order, onBack }) {
  if (!order) return null;
  return (
    <main className="tracking-page page-container">
      <button className="text-button" onClick={onBack}>← Back to home</button>
      <div className="tracking-card">
        <div className="success-mark"><Check size={28} /></div>
        <p className="eyebrow">ORDER CONFIRMED</p>
        <h1>Your food is on its way!</h1>
        <p className="muted">Order #{order.id} · Total paid ₹{order.total}</p>
        <div className="tracking-progress">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return <div className={`tracking-stage ${index <= order.stage ? "complete" : ""}`} key={stage.title}>
              <div className="stage-icon"><Icon size={19} /></div>
              <div><h3>{stage.title}</h3><p>{stage.detail}</p></div>
              {index <= order.stage && <span className="stage-check"><Check size={14} /></span>}
            </div>;
          })}
        </div>
        <p className="tracking-note">Demo tracking: the order status updates automatically in this browser.</p>
        <button className="primary-button" onClick={onBack}>Continue exploring</button>
      </div>
    </main>
  );
}
