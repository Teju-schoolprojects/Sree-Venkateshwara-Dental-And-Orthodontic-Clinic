import React, { useState } from 'react';
import { X, Star, CheckCircle2 } from 'lucide-react';

export default function ReviewModal({ isOpen, onClose, onReviewSubmitted }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [treatment, setTreatment] = useState('Dental Care');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) {
      alert('Please enter your name and review details.');
      return;
    }
    const newRev = {
      id: Date.now(),
      name,
      rating,
      treatment,
      comment,
      date: 'Just now'
    };
    onReviewSubmitted(newRev);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <div className="modal-title">
            <h3>Write a Patient Review</h3>
            <p>Sree Venkateshwara Dental & Orthodontic Clinic</p>
          </div>
          <button className="modal-close-btn" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-100)', color: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Thank You for Your Feedback!</h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Your review has been submitted successfully and posted on the page.
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleClose}>
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ textAlign: 'center' }}>
                <label className="form-label">Your Rating</label>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', cursor: 'pointer', margin: '0.5rem 0' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={28}
                      fill={(hoverRating || rating) >= star ? "#f59e0b" : "none"}
                      color="#f59e0b"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Your Full Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Suresh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Treatment Received</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Bleeding Gums Care / Braces / Checkup"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Feedback / Review *</label>
                <textarea
                  rows="4"
                  className="form-textarea"
                  placeholder="Tell us about your treatment experience with Dr. Anand Kumar..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <span>Submit Review</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
