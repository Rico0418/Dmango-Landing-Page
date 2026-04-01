import res1Exterior from '../assets/Residence1/exterior.jpg';
import res2Building from '../assets/building.jpg';
import './Locations.css';

export default function Locations() {
  const locations = [
    {
      id: 'dmangoresidence1',
      name: 'Dmango Residence 1',
      image: res1Exterior,
      label: 'Monthly',
      mapLink: 'https://maps.google.com/?q=Dmango+Residence+1'
    },
    {
      id: 'dmangoresidence2',
      name: 'Dmango Residence 2',
      image: res2Building,
      label: 'Daily & Monthly',
      mapLink: 'https://maps.google.com/?q=Dmango+Residence+2'
    }
  ];

  return (
    <section id="locations" className="section-padding container">
      <div className="section-header">
        <h2 className="display-lg">Our Locations</h2>
        <p className="body-lg text-muted">Curated spaces designed for your lifestyle.</p>
      </div>

      <div className="locations-grid">
        {locations.map((loc) => (
          <div key={loc.id} className="location-card">
            <div className="location-image-wrapper">
              <img src={loc.image} alt={loc.name} className="location-image" />
              <div className="location-chip label-md">{loc.label}</div>
            </div>
            <div className="location-info">
              <h3>{loc.name}</h3>
              <button className="btn-text" onClick={() => window.open(loc.mapLink, '_blank')}>Explore Location →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
