import { useDeck } from '../hooks/useDeck';

export default function PricingDots() {
  const { pricingOption, setPricingOption } = useDeck();

  return (
    <div className="pricing-dots">
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className={`pd ${pricingOption === n ? 'active' : ''}`}
          onClick={() => setPricingOption(n)}
        />
      ))}
    </div>
  );
}
