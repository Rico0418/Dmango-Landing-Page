import { useState } from 'react';
import './Rooms.css';

import res1Pic1 from '../assets/Room Residence 1/picture_1.jpg';
import res1Pic2 from '../assets/Room Residence 1/picture_2.jpg';
import res1Pic3 from '../assets/Room Residence 1/picture_3.jpg';
import res1Pic4 from '../assets/Room Residence 1/picture_4.jpg';
import roomPng from '../assets/room.png';
import toiletJpg from '../assets/toilet.jpg';

const Carousel = ({ images, alt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel-container" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <img 
        src={images[currentIndex]} 
        alt={`${alt} - ${currentIndex + 1}`} 
        className="room-image" 
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
      />
      {images.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            &#10094;
          </button>
          <button 
            onClick={nextSlide}
            style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            &#10095;
          </button>
          <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '5px', zIndex: 2 }}>
            {images.map((_, idx) => (
              <span 
                key={idx} 
                style={{ width: '8px', height: '8px', borderRadius: '50%', background: idx === currentIndex ? 'white' : 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default function Rooms() {
  const rooms = [
    {
      id: 'monthly1',
      name: 'Monthly Dmango Residence 1',
      facilities: ['TV', 'Internet', 'Indoor Toilet', 'Daily Cleaning', 'Hot Water'],
      price: 'From Rp 1.500.000/mo',
      images: [res1Pic1, res1Pic2, res1Pic3, res1Pic4]
    },
    {
      id: 'monthly2',
      name: 'Monthly Dmango Residence 2',
      facilities: ['TV', 'Internet', 'Indoor Toilet', 'Daily Cleaning', 'Hot Water'],
      price: 'From Rp 2.500.000/mo',
      images: [roomPng, toiletJpg]
    },
    {
      id: 'daily',
      name: 'Daily Dmango Residence 2',
      facilities: ['TV', 'Internet', 'Indoor Toilet', 'Daily Cleaning', 'Hot Water'],
      price: 'From Rp 150.000/day',
      images: [roomPng, toiletJpg]
    }
  ];

  return (
    <section id="rooms" className="section-padding container">
      <div className="section-header">
        <h2 className="display-lg">Curated Living Spaces</h2>
        <p className="body-lg text-muted">Explore our range of rooms available connecting you to comfort.</p>
      </div>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <div className="room-image-wrapper">
              <Carousel images={room.images} alt={room.name} />
            </div>
            <div className="room-info">
              <h3>{room.name}</h3>
              <ul className="facilities-list text-muted" style={{ paddingLeft: '20px', margin: '15px 0', fontSize: '0.95rem', listStyleType: 'disc' }}>
                {room.facilities.map((facility, idx) => (
                  <li key={idx} style={{ marginBottom: '5px' }}>{facility}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
