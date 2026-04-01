import './Pricing.css';

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const pricingPlans = [
    {
      id: 'daily',
      title: 'Daily Rate',
      location: 'The Grove Only',
      price: '$45',
      period: '/night',
      features: [
        'Fully furnished room',
        'Fresh linens daily',
        'Access to all shared facilities',
        'Free high-speed WiFi'
      ]
    },
    {
      id: 'monthly',
      title: 'Monthly Rate',
      location: 'The Orchard & The Grove',
      price: '$400',
      period: '/month',
      features: [
        'Fully furnished room',
        'Weekly room cleaning',
        'Access to all shared facilities',
        'Utility bills included'
      ],
      highlight: true
    }
  ];

  return (
    <section id="pricing" className="section-padding container">
      <div className="section-header text-center">
        <h2 className="display-lg">Transparent Value</h2>
        <p className="body-lg text-muted">Flexible rates for daily or monthly stays. Contact our caretaker for the best current offer.</p>
      </div>

      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <div key={plan.id} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
            {plan.highlight && <div className="pricing-badge label-md">Most Popular</div>}
            <div className="pricing-header">
              <h3>{plan.title}</h3>
              <p className="body-lg text-muted">{plan.location}</p>
            </div>
            
            <div className="pricing-amount">
              <span className="price">{plan.price}</span>
              <span className="period">{plan.period}</span>
              {plan.id === 'monthly' && <span className="period block text-sm">starting from</span>}
            </div>

            <ul className="pricing-features">
              {plan.features.map((feat, idx) => (
                <li key={idx} className="body-lg">
                  <svg className="check-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {feat}
                </li>
              ))}
            </ul>

            <button 
              className={`btn-pricing ${plan.highlight ? 'primary' : 'secondary'}`}
              onClick={scrollToContact}
            >
              Contact Caretaker
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
