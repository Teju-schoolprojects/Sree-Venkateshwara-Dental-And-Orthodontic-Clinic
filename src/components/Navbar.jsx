import React, { useState, useEffect } from 'react';
import { Phone, Clock, MapPin, Calendar, Sparkles } from 'lucide-react';

export default function Navbar({ onBookClick, isOpenNow, nextStatusMessage }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner Announcement */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-info">
            <div className="top-bar-item">
              <MapPin size={14} />
              <span>Aminpura, Near KSRTC Bus Stop, Koppal (583231)</span>
            </div>
            <div className="top-bar-item">
              <Clock size={14} />
              <span>Mon-Fri: 10:30 AM - 1:30 PM & 5:00 PM - 7:30 PM</span>
            </div>
          </div>
          <div className="top-bar-info">
            <a href="tel:9448434888" className="top-bar-item" style={{ color: '#5eead4', fontWeight: 600 }}>
              <Phone size={14} />
              <span>+91 9448434888</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <a href="#" className="brand-logo">
            <div className="logo-icon-bg">
              <Sparkles size={26} />
            </div>
            <div className="brand-text">
              <h1>Sree Venkateshwara</h1>
              <span>Dental & Orthodontic Clinic</span>
            </div>
          </a>

          {/* Navigation Links in Sequence */}
          <nav>
            <ul className="nav-links">
              <li><a href="#home" className="nav-link">Home</a></li>
              <li><a href="#doctor" className="nav-link">Our Doctor</a></li>
              <li><a href="#services" className="nav-link">Services</a></li>
              <li><a href="#symptom-checker" className="nav-link">Gum Health Checker</a></li>
              <li><a href="#reviews" className="nav-link">Reviews</a></li>
              <li><a href="#schedule" className="nav-link">Hours & Location</a></li>
              <li><a href="#faq" className="nav-link">FAQs</a></li>
            </ul>
          </nav>

          {/* Nav Actions & Status */}
          <div className="nav-actions">
            {/* Live Open / Closed Pill */}
            <div className={`status-pill ${isOpenNow ? 'open' : 'closed'}`} title={nextStatusMessage}>
              <span className="pulse-dot"></span>
              <span>{isOpenNow ? 'OPEN NOW' : 'CLOSED NOW'}</span>
            </div>

            <button className="btn btn-primary" onClick={() => onBookClick()}>
              <Calendar size={18} />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
