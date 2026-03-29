import { useMemo, useState } from 'react';

const SERVICES = {
  leakRepair: { label: 'Leak repair', price: 85 },
  tapReplacement: { label: 'Tap replacement', price: 95 },
  toiletRepair: { label: 'Toilet repair', price: 110 },
  radiatorInstall: { label: 'Radiator install', price: 180 },
  boilerService: { label: 'Boiler service', price: 90 },
};

export default function QuoteCalculator() {
  const [service, setService] = useState('');
  const [emergency, setEmergency] = useState(false);
  const [weekend, setWeekend] = useState(false);
  const [propertyType, setPropertyType] = useState('');

  const quote = useMemo(() => {

    if (!service) {
      return;
    }

    let total = SERVICES[service].price;

    if (emergency) total += 60;
    if (weekend) total += 40;
    if (propertyType === 'commercial') total += 50;

    return total;
  }, [service, emergency, weekend, propertyType]);

  return (
    <div className="quote-calculator">
      <h2>Quote Estimate</h2>
      <p>Select the job details below for a rough estimate.</p>
      <br />
      <div className="field">
        <label htmlFor="service">Service</label>
        <select
          id="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="" disabled>Choose service</option>
          {Object.entries(SERVICES).map(([key, item]) => (
            <option key={key} value={key}>
              {item.label} (£{item.price})
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="propertyType">Property type</label>
        <select
          id="propertyType"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        >
          <option value="" disabled>Choose type</option>
          <option value="house">House / Flat</option>
          <option value="commercial">Commercial</option>
        </select>
      </div>

      <div className="checkboxes">
        <label>
          <input
            type="checkbox"
            checked={emergency}
            onChange={(e) => setEmergency(e.target.checked)}
          />
          Emergency callout
        </label>

        <label>
          <input
            type="checkbox"
            checked={weekend}
            onChange={(e) => setWeekend(e.target.checked)}
          />
          Weekend booking
        </label>
      </div>

      <div className="quote-result">
        <span>Estimated quote</span>
        {quote && <strong>£{quote}</strong>}
      </div>

      <p className="disclaimer">
        <em>This is a guide price only. Final cost may vary after inspection.</em>
      </p>

      <style jsx>{`
        .quote-calculator {
          max-width: 520px;
          margin: 0 auto;
          padding: 0.5rem 0.75rem 1rem;
          border-radius: 12px;
          background: #f9f9f9;
        }

        h2 {
          margin-top: 0;
          margin-bottom: 0.5rem;
        }

        p {
          margin-top: 0;
        }

        .field {
          margin-bottom: 1rem;
        }

        label {
          display: block;
          margin-bottom: 0.4rem;
          font-weight: 600;
        }

        select {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          background: #fff;
          border-radius: 8px;
          font-size: 1rem;
        }

        .checkboxes {
          display: grid;
          gap: 0.75rem;
          margin: 1rem 0 1.25rem;
        }

        .checkboxes label {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-weight: 500;
          margin: 0;
        }

        .quote-result {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-radius: 10px;
          background: #eee;
          margin-bottom: 1rem;
        }

        .quote-result strong {
          font-size: 1.5rem;
        }

        .disclaimer {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 0;
        }
      `}</style>
      <div id="quote-end"></div>
    </div>
  );
}