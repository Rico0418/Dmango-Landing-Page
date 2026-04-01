import { Wifi, Snowflake, Coffee, CarFront, ShieldCheck, WashingMachine } from 'lucide-react';
import './Facilities.css';

export default function Facilities() {
  const facilities = [
    { id: 'wifi', name: 'High-Speed WiFi', icon: Wifi },
    { id: 'ac', name: 'Air Conditioning', icon: Snowflake },
    { id: 'kitchen', name: 'Shared Kitchen', icon: Coffee },
    { id: 'parking', name: 'Secure Parking', icon: CarFront },
    { id: 'security', name: '24/7 Security', icon: ShieldCheck },
  ];

  return (
    <section id="facilities" className="section-padding container">
      <div className="section-header text-center">
        <h2 className="display-lg">Everything You Need To Thrive</h2>
        <p className="body-lg text-muted">We provide all the modern essentials so you can focus on what matters most to you.</p>
      </div>

      <div className="facilities-grid">
        {facilities.map((fac) => {
          const Icon = fac.icon;
          return (
            <div key={fac.id} className="facility-item">
              <div className="facility-icon-container">
                <Icon size={32} strokeWidth={1.5} color="var(--primary)" />
              </div>
              <span className="label-md">{fac.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
