import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MessageSquare, Download, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const TIME_SLOTS = [
  '10:30 AM (Morning)',
  '11:15 AM (Morning)',
  '12:00 PM (Morning)',
  '12:45 PM (Morning)',
  '05:00 PM (Evening)',
  '05:45 PM (Evening)',
  '06:30 PM (Evening)',
  '07:00 PM (Evening)'
];

const SERVICES_LIST = [
  'Bleeding Gums & Periodontal Care',
  'Orthodontic Treatments (Braces & Aligners)',
  'Comprehensive Dental Consultation',
  'Dental Implants & Restoration',
  'Oral & Dental Surgery',
  'Preventive & Cosmetic Dentistry'
];

export default function BookingModal({ isOpen, onClose, initialService = '' }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: initialService || SERVICES_LIST[0],
    doctor: 'Dr. Anand Kumar',
    date: new Date().toISOString().split('T')[0],
    timeSlot: TIME_SLOTS[0],
    patientName: '',
    phone: '',
    age: '',
    notes: ''
  });

  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (!formData.patientName || !formData.phone) {
        alert('Please fill in your name and phone number.');
        return;
      }
      // Generate reference ID
      const randomCode = 'SVD-' + Math.floor(1000 + Math.random() * 9000);
      setBookingRef(randomCode);
      setStep(3);

      // Trigger Confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    onClose();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Sree Venkateshwara Dental Clinic,\nI have booked an appointment online!\n\nBooking Ref: ${bookingRef}\nPatient: ${formData.patientName}\nPhone: ${formData.phone}\nService: ${formData.service}\nDoctor: ${formData.doctor}\nDate: ${formData.date}\nTime Slot: ${formData.timeSlot}`
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <h3>{step === 3 ? 'Appointment Confirmed!' : 'Book Dental Appointment'}</h3>
            <p>{step === 3 ? 'Your slot is reserved with Dr. Anand Kumar' : 'Sree Venkateshwara Dental & Orthodontic Clinic'}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {step === 1 && (
            <form onSubmit={handleNextStep}>
              <div className="form-group">
                <label className="form-label">Select Dental Service</label>
                <select
                  name="service"
                  className="form-select"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  {SERVICES_LIST.map((srv, idx) => (
                    <option key={idx} value={srv}>{srv}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Consulting Doctor</label>
                <input
                  type="text"
                  className="form-input"
                  value="Dr. Anand Kumar (Dentist & Dental Surgeon)"
                  disabled
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    className="form-input"
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Time Slot</label>
                  <select
                    name="timeSlot"
                    className="form-select"
                    value={formData.timeSlot}
                    onChange={handleChange}
                    required
                  >
                    {TIME_SLOTS.map((slot, idx) => (
                      <option key={idx} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                <span>Continue to Patient Info</span>
                <Clock size={18} />
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNextStep}>
              <div className="form-group">
                <label className="form-label">Full Patient Name *</label>
                <input
                  type="text"
                  name="patientName"
                  placeholder="e.g. Ramesh Kumar"
                  className="form-input"
                  value={formData.patientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="e.g. 9876543210"
                    className="form-input"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Age (Optional)</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="e.g. 28"
                    className="form-input"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Symptoms / Notes (Optional)</label>
                <textarea
                  name="notes"
                  rows="3"
                  placeholder="e.g. Bleeding gums since 2 weeks, sensitive to cold water..."
                  className="form-textarea"
                  value={formData.notes}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                  <span>Confirm Appointment Slot</span>
                  <CheckCircle2 size={18} />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="receipt-card">
              <div className="receipt-icon">
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--slate-900)' }}>Booking Received!</h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.95rem' }}>
                Your appointment slot is reserved at Sree Venkateshwara Dental Clinic.
              </p>

              <div className="receipt-code">
                {bookingRef}
              </div>

              <div style={{ textAlign: 'left', background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', margin: '1rem 0', fontSize: '0.9rem' }}>
                <div><strong>Patient:</strong> {formData.patientName}</div>
                <div><strong>Phone:</strong> {formData.phone}</div>
                <div><strong>Service:</strong> {formData.service}</div>
                <div><strong>Doctor:</strong> {formData.doctor}</div>
                <div><strong>Date & Time:</strong> {formData.date} @ {formData.timeSlot}</div>
                <div><strong>Location:</strong> Aminpura, Near KSRTC Bus Stop, Koppal</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
                <a
                  href={`https://wa.me/919448434888?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                >
                  <MessageSquare size={18} />
                  <span>Send Confirmation to Clinic WhatsApp</span>
                </a>

                <button className="btn btn-secondary" onClick={handleReset}>
                  <span>Done / Close</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
