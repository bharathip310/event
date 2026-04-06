export default function PricingCard({ plan }) {
  return (
    <div className="price-card">
      <h3>{plan.title}</h3>
      <p>{plan.price}</p>
    </div>
  );
}
