import React from 'react';
import { Award, Sparkles, UserPlus, CreditCard } from 'lucide-react';

export default function InfoStrip() {
  return (
    <section className="info-strip">
      <div className="container info-strip-grid">
        <div className="info-strip-card">
          <div className="info-strip-icon">
            <Award size={24} />
          </div>
          <div className="info-strip-content">
            <h3>Experienced Doctors</h3>
            <p>Lead Dentist Dr. Anand Kumar & dedicated specialist dental team.</p>
          </div>
        </div>

        <div className="info-strip-card">
          <div className="info-strip-icon">
            <Sparkles size={24} />
          </div>
          <div className="info-strip-content">
            <h3>Modern Equipment</h3>
            <p>Advanced diagnostic & painless treatment technology.</p>
          </div>
        </div>

        <div className="info-strip-card">
          <div className="info-strip-icon">
            <UserPlus size={24} />
          </div>
          <div className="info-strip-content">
            <h3>Accepting New Patients</h3>
            <p>Warm onboarding, zero waiting hassle & personalized care plans.</p>
          </div>
        </div>

        <div className="info-strip-card">
          <div className="info-strip-icon">
            <CreditCard size={24} />
          </div>
          <div className="info-strip-content">
            <h3>Transparent & Affordable</h3>
            <p>Accepting Cash, UPI & Card payments for all treatments.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
