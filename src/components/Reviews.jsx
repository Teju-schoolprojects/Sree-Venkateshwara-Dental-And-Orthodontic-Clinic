import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, User } from 'lucide-react';

const DEFAULT_REVIEWS = [
  {
    id: 1,
    name: 'Rajesh Patil',
    date: '1 month ago',
    rating: 5,
    treatment: 'Bleeding Gums Care',
    comment: 'Dr. Anand Kumar is extremely patient and explained the root cause of my bleeding gums clearly. The treatment was painless and the clinic facilities are top class.'
  },
  {
    id: 2,
    name: 'Priyanka K.',
    date: '2 months ago',
    rating: 5,
    treatment: 'Orthodontic Braces',
    comment: 'Got my ceramic braces done here. Very hygienic clinic right near KSRTC bus stop Koppal. Highly satisfied with the result!'
  },
  {
    id: 3,
    name: 'Basavaraj M.',
    date: '3 months ago',
    rating: 4,
    treatment: 'Dental Consultation & Cleaning',
    comment: 'Friendly doctor and polite staff. Very convenient appointment timing in the evening. Recommended for dental care in Koppal.'
  }
];

export default function Reviews({ onAddReviewClick }) {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Verified Patient Feedback</div>
          <h2 className="section-title">Loved by Patients Across Koppal</h2>
          <p className="section-subtitle">
            Read authentic reviews and ratings from our patients who experienced comfortable, high-quality dental care.
          </p>
        </div>

        {/* Rating Summary Banner */}
        <div className="ratings-summary-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="big-rating-number">4.6</div>
            <div className="rating-meta">
              <div className="stars" style={{ marginBottom: '0.3rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <h3>Overall Clinic Rating</h3>
              <p>Based on 14+ verified patient reviews on Justdial & Google</p>
            </div>
          </div>

          <button className="btn btn-secondary" onClick={() => onAddReviewClick()}>
            <MessageSquarePlus size={18} color="#0d9488" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="reviews-grid">
          {DEFAULT_REVIEWS.map((rev) => (
            <div className="review-card" key={rev.id}>
              <div>
                <div className="review-header">
                  <div className="avatar-circle">
                    {rev.name.charAt(0)}
                  </div>
                  <div className="reviewer-info">
                    <h4>{rev.name}</h4>
                    <span>{rev.treatment} • {rev.date}</span>
                  </div>
                </div>

                <div className="review-stars">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>

                <p className="review-text">"{rev.comment}"</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '1.25rem', fontSize: '0.8rem', color: '#059669', fontWeight: 600 }}>
                <CheckCircle2 size={14} />
                <span>Verified Patient Visit</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
