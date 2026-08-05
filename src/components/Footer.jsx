import React from 'react';
import { Sparkles, Phone, MapPin, Clock, Heart } from 'lucide-react';

export default function Footer({ onBookClick }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="brand-logo" style={{ marginBottom: '1.25rem' }}>
              <div className="logo-icon-bg">
                <Sparkles size={24} />
              </div>
              <div className="brand-text">
                <h1 style={{ color: 'white' }}>Sree Venkateshwara</h1>
                <span style={{ color: 'var(--primary-300)' }}>Dental & Orthodontic Clinic</span>
              </div>
            </div>
            <p>
              Dedicated to comprehensive preventive, restorative, and aesthetic dental care in Koppal. Expert care led by Dr. Anand Kumar.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }} onClick={onBookClick}>
                Book Appointment
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#services">Our Services</a></li>
              <li><a href="#symptom-checker">Gum Health Checker</a></li>
              <li><a href="#doctor">Dr. Anand Kumar</a></li>
              <li><a href="#schedule">Working Hours</a></li>
              <li><a href="#reviews">Patient Reviews</a></li>
              <li><a href="#faq">Clinic FAQs</a></li>
            </ul>
          </div>

          {/* Specialities */}
          <div className="footer-col">
            <h4>Dental Specialities</h4>
            <ul className="footer-links">
              <li><a href="#services">Bleeding Gums Treatment</a></li>
              <li><a href="#services">Orthodontic Braces & Aligners</a></li>
              <li><a href="#services">Dental Implants & Crowns</a></li>
              <li><a href="#services">Painless Tooth Extraction</a></li>
              <li><a href="#services">Teeth Whitening & Cleaning</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="footer-links" style={{ gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.6rem' }}>
                <MapPin size={18} color="var(--primary-400)" style={{ flexShrink: 0 }} />
                <span>Aminpura, Near KSRTC Bus Stop, Koppal, Karnataka - 583231</span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem' }}>
                <Phone size={18} color="var(--primary-400)" style={{ flexShrink: 0 }} />
                <a href="tel:9448434888" style={{ color: 'white', fontWeight: 600 }}>+91 9448434888</a>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem' }}>
                <Clock size={18} color="var(--primary-400)" style={{ flexShrink: 0 }} />
                <span>Mon-Fri: 10:30 AM-1:30 PM & 5:00 PM-7:30 PM<br/>Sat: 10:00 AM-1:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Sree Venkateshwara Dental And Orthodontic Clinic. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Crafted for Exceptional Oral Care</span>
            <Heart size={14} fill="#f43f5e" color="#f43f5e" />
          </div>
        </div>
      </div>
    </footer>
  );
}
