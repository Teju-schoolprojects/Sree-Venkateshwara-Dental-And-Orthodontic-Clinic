import React from 'react';
import { Clock, MapPin, Navigation, Phone, Mail, Building, CheckCircle2 } from 'lucide-react';

const WEEKLY_HOURS = [
  { day: 'Monday', index: 1, hours: '10:30 AM – 1:30 PM | 5:00 PM – 7:30 PM' },
  { day: 'Tuesday', index: 2, hours: '10:30 AM – 1:30 PM | 5:00 PM – 7:30 PM' },
  { day: 'Wednesday', index: 3, hours: '10:30 AM – 1:30 PM | 5:00 PM – 7:30 PM' },
  { day: 'Thursday', index: 4, hours: '10:30 AM – 1:30 PM | 5:00 PM – 7:30 PM' },
  { day: 'Friday', index: 5, hours: '10:30 AM – 1:30 PM | 5:00 PM – 7:30 PM' },
  { day: 'Saturday', index: 6, hours: '10:00 AM – 1:30 PM (Morning Only)' },
  { day: 'Sunday', index: 0, hours: 'Closed', isClosed: true }
];

export default function ScheduleLocation({ currentDayIndex, isOpenNow }) {
  // Map iframe URL for Koppal coordinates 15.3493833, 76.1487887
  const mapIframeUrl = `https://maps.google.com/maps?q=15.3493833,76.1487887&hl=en&z=16&output=embed`;

  return (
    <section id="schedule" className="schedule-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Visit Our Clinic</div>
          <h2 className="section-title">Working Hours & Location</h2>
          <p className="section-subtitle">
            Conveniently located near the KSRTC Bus Stop in Aminpura, Koppal. Walk-ins and scheduled appointments welcome.
          </p>
        </div>

        <div className="schedule-grid">
          {/* Working Hours Card */}
          <div className="schedule-card">
            <h3 className="schedule-title">
              <Clock size={24} />
              <span>Clinic Schedule & Timings</span>
            </h3>

            <div className="hours-table">
              {WEEKLY_HOURS.map((item) => {
                const isToday = item.index === currentDayIndex;
                return (
                  <div
                    key={item.day}
                    className={`hours-row ${isToday ? 'current-day' : ''}`}
                  >
                    <div className="day-name">
                      <span>{item.day}</span>
                      {isToday && <span className="today-tag">Today</span>}
                    </div>

                    <div className={`time-slot ${item.isClosed ? 'closed' : ''}`}>
                      {item.hours}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isOpenNow ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                border: `1px solid ${isOpenNow ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <CheckCircle2 size={20} color={isOpenNow ? '#059669' : '#e11d48'} />
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: isOpenNow ? '#065f46' : '#9f1239' }}>
                {isOpenNow
                  ? 'Clinic is currently OPEN for appointments and consultation.'
                  : 'Clinic is currently CLOSED. You can book an appointment online for the next session.'}
              </span>
            </div>
          </div>

          {/* Location & Directions Card */}
          <div className="map-card">
            <h3 className="schedule-title">
              <MapPin size={24} />
              <span>Location & Contact Details</span>
            </h3>

            <div className="address-details">
              <div className="address-item">
                <Building size={20} />
                <div>
                  <strong>Sree Venkateshwara Dental & Orthodontic Clinic</strong>
                  <div>Aminpura, Near KSRTC Bus Stop</div>
                  <div>Koppal, Karnataka - 583231</div>
                </div>
              </div>

              <div className="address-item">
                <Phone size={20} />
                <div>
                  <strong>Phone / Call:</strong> +91 9448434888
                </div>
              </div>

              <div className="address-item">
                <Navigation size={20} />
                <div>
                  <strong>Landmark:</strong> Directly Opposite / Near KSRTC Main Bus Station, Koppal
                </div>
              </div>
            </div>

            {/* Embedded Interactive Map */}
            <div className="map-container-frame">
              <iframe
                title="Sree Venkateshwara Dental Clinic Location Map"
                src={mapIframeUrl}
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=15.3493833,76.1487887"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                <Navigation size={18} color="#0d9488" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
