import './Hero.css';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRooms = () => {
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content container">
        <h1 className="display-lg hero-title">
          A Warm Hearth<br />
          Away From Home
        </h1>
        <p className="hero-subtitle body-lg">
          Discover a living space designed for comfort, community, and peace of mind. 
          Experience premium boarding that feels like home.
        </p>
        <div className="hero-actions">
          <button className="btn-hero-primary" onClick={scrollToRooms}>
            Explore Rooms
          </button>
          <button className="btn-hero-secondary" onClick={scrollToContact}>
            Contact Caretaker
          </button>
        </div>
      </div>
    </section>
  );
}
