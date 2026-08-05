import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

export default function FloatingActions({ onBookClick }) {
  return (
    <div className="floating-bar">
      <a
        href="tel:9448434888"
        className="floating-btn floating-phone"
        title="Call Clinic 9448434888"
      >
        <Phone size={24} />
      </a>

      <a
        href="https://wa.me/919448434888?text=Hello%20Sree%20Venkateshwara%20Dental%20Clinic,%20I%20would%20like%20to%20inquire%20about%20dental%20appointments"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-whatsapp"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={24} />
      </a>
    </div>
  );
}
