import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = element.offsetTop - 80; // account for navbar height
      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          Dmango House
        </div>
        <div className="navbar-links">
          <button onClick={() => scrollTo('locations')}>Locations</button>
          <button onClick={() => scrollTo('rooms')}>Rooms</button>
          <button onClick={() => scrollTo('facilities')}>Facilities</button>
        </div>
        <div className="navbar-cta">
          <button className="btn-primary" onClick={() => scrollTo('contact')}>
            Book a Room
          </button>
        </div>
      </div>
    </nav>
  );
}
