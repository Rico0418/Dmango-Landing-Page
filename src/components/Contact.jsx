import { PhoneCall, Mail, MessageCircle } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="section-padding container">
      <div className="contact-wrapper">
        <div className="section-header text-center">
          <h2 className="display-lg">Interested? Reach out to us directly</h2>
          <p className="body-lg text-muted">
            Our caretaker is available daily for viewings and questions about lease terms. We look forward to welcoming you.
          </p>
        </div>

        <div className="contact-methods">
          {/* <div className="contact-card">
            <div className="contact-icon">
              <PhoneCall size={24} color="var(--primary)" />
            </div>
            <h3>Phone Support</h3>
            <p className="body-lg text-muted">Available 8 AM - 8 PM daily</p>
            <a href="tel:+15553429000" className="contact-link">+1 (555) 342-9000</a>
          </div> */}

          <div className="contact-card highlight-whatsapp">
            <div className="contact-icon whatsapp">
              <MessageCircle size={28} color="#ffffff" />
            </div>
            <h3>WhatsApp</h3>
            <p className="body-lg text-muted text-white">Fastest way to reach us</p>
            <a href="https://wa.me/15553429000" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Chat on WhatsApp
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <Mail size={24} color="var(--primary)" />
            </div>
            <h3>Email Address</h3>
            <p className="body-lg text-muted">Typical response within 2 hours</p>
            <a href="mailto:dmangohouse@gmail.com" className="contact-link">dmangohouse@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
