import React from 'react';
import { Star, Award, GraduationCap, HeartHandshake, Calendar, CheckCircle2 } from 'lucide-react';

export default function DoctorSection({ onBookClick }) {
  return (
    <section id="doctor" className="doctor-section">
      <div className="container">
        <div className="doctor-grid">
          {/* Left Column: Doctor Credential Card */}
          <div className="doctor-image-wrapper">
            <div
              className="doctor-image-card"
              style={{
                background: 'linear-gradient(135deg, var(--primary-50) 0%, #ccfbf1 100%)',
                border: '2px solid var(--primary-200)',
                padding: '3rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: '420px'
              }}
            >
              <div
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  marginBottom: '1.5rem',
                  boxShadow: '0 8px 25px rgba(13, 148, 136, 0.3)'
                }}
              >
                <GraduationCap size={52} />
              </div>

              <h3 style={{ fontSize: '1.5rem', color: 'var(--slate-900)', marginBottom: '0.3rem' }}>
                Dr. Anand Kumar
              </h3>
              <p style={{ color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                BDS • Dental Surgeon
              </p>

              <div
                style={{
                  background: 'white',
                  padding: '0.75rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-sm)',
                  fontSize: '0.85rem',
                  color: 'var(--slate-600)',
                  lineHeight: '1.5'
                }}
              >
                Expertise in Orthodontics, Bleeding Gums Therapy & Painless Extractions
              </div>
            </div>

            <div className="doctor-badge-rating">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <span>4.1 / 5.0 Doctor Rating</span>
            </div>
          </div>

          {/* Right Column: Bio & Credentials */}
          <div className="doctor-content">
            <div className="section-tag">Meet Our Lead Specialist</div>
            <h2 className="doctor-name">Dr. Anand Kumar</h2>
            <div className="doctor-spec">Lead Dental Surgeon & Orthodontic Care Practitioner</div>

            <p className="doctor-bio">
              Dr. Anand Kumar is dedicated to delivering high-precision, painless dental treatments for patients of all age groups in Koppal. With a strong focus on preventive oral health, periodontal care, and restorative orthodontics, Dr. Anand ensures every patient receives personalized care in a comfortable, hygienic environment.
            </p>

            <div className="doctor-highlights-list">
              <div className="doc-feature">
                <GraduationCap size={20} />
                <span>BDS Dental Surgeon</span>
              </div>
              <div className="doc-feature">
                <Award size={20} />
                <span>Orthodontics & Braces Expert</span>
              </div>
              <div className="doc-feature">
                <HeartHandshake size={20} />
                <span>Patient-Centered Approach</span>
              </div>
              <div className="doc-feature">
                <CheckCircle2 size={20} />
                <span>Gentle & Painless Techniques</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => onBookClick()}>
                <Calendar size={18} />
                <span>Book Consultation with Dr. Anand</span>
              </button>

              <a href="tel:9448434888" className="btn btn-secondary">
                <span>Call Clinic: 9448434888</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
