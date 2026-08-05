import React from 'react';
import { Calendar, Phone, MessageSquare, Star, ShieldCheck, UserCheck, Clock, MapPin } from 'lucide-react';

export default function Hero({ onBookClick, isOpenNow }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-accent"></div>
      <div className="container hero-grid">
        {/* Left Column: Text & CTAs */}
        <div className="hero-content">
          <div className="hero-badge">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <span>4.6 / 5.0 Rating (14+ Verified Patient Reviews)</span>
          </div>

          <h1 className="hero-title">
            Your Smile Deserves <span>World-Class Dental Care</span>
          </h1>

          <p className="hero-desc">
            Sree Venkateshwara Dental & Orthodontic Clinic provides state-of-the-art preventive, orthodontic (braces & aligners), gum disease treatment, and dental surgery led by Dr. Anand Kumar.
          </p>

          <div className="hero-cta-group">
            <button className="btn btn-primary" onClick={() => onBookClick()}>
              <Calendar size={19} />
              <span>Book Appointment</span>
            </button>

            <a href="tel:9448434888" className="btn btn-secondary">
              <Phone size={19} color="#0d9488" />
              <span>Call: 9448434888</span>
            </a>

            <a
              href="https://wa.me/919448434888?text=Hello%20Sree%20Venkateshwara%20Dental%20Clinic,%20I%20would%20like%20to%20inquire%20about%20dental%20treatments"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageSquare size={19} />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <div className="highlight-icon">
                <UserCheck size={20} />
              </div>
              <div className="highlight-text">
                <h4>Expert Care</h4>
                <p>Dr. Anand Kumar</p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon">
                <ShieldCheck size={20} />
              </div>
              <div className="highlight-text">
                <h4>Periodontal Care</h4>
                <p>Bleeding Gums Specialist</p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon">
                <MapPin size={20} />
              </div>
              <div className="highlight-text">
                <h4>Convenient Spot</h4>
                <p>Near KSRTC Bus Stop</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Embedded Clinic Video */}
        <div className="hero-media-wrapper">
          <div
            className="hero-media-card"
            style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              border: '4px solid #ffffff',
              background: '#0f172a',
              position: 'relative'
            }}
          >
            <video
              src="./assets/clinic_video.mp4"
              controls
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '520px',
                objectFit: 'contain',
                display: 'block'
              }}
            >
              Your browser does not support HTML5 video playback.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
