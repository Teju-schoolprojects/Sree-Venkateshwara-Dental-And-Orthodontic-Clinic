import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS_DATA = [
  {
    question: 'How can I contact Sree Venkateshwara Dental And Orthodontic Clinic in Aminpura, Koppal?',
    answer: 'You can contact the clinic directly at +91 9448434888 or send a WhatsApp message. You can also book an appointment online directly through this website.'
  },
  {
    question: 'Why do my gums bleed during brushing, and how is it treated at the clinic?',
    answer: 'Bleeding gums are commonly caused by bacterial plaque buildup along the gumline (gingivitis or periodontitis). At Sree Venkateshwara Dental Clinic, Dr. Anand Kumar provides comprehensive periodontal evaluations, deep scaling, root planing, and customized oral hygiene care to stop bleeding and protect your gums.'
  },
  {
    question: 'What are the clinic opening hours?',
    answer: 'The clinic is open Monday through Friday from 10:30 AM to 1:30 PM and 5:00 PM to 7:30 PM. On Saturday, morning hours are 10:00 AM to 1:30 PM. The clinic is closed on Sundays.'
  },
  {
    question: 'Is Sree Venkateshwara Dental Clinic accepting new patients?',
    answer: 'Yes! We warmly welcome new patients of all ages. The onboarding process is quick, and we offer flexible appointment scheduling to fit your schedule.'
  },
  {
    question: 'What types of orthodontic braces and aligners do you offer?',
    answer: 'We provide traditional metal braces, aesthetic ceramic braces, and modern clear invisible aligners for adults and children to correct misaligned teeth and jaw issues.'
  },
  {
    question: 'What payment modes are accepted at the clinic?',
    answer: 'We accept Cash, UPI (Google Pay, PhonePe, Paytm), and major Debit/Credit cards for all consultations and treatments.'
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Got Questions?</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find quick answers to common queries regarding appointments, dental treatments, bleeding gums, and clinic timings.
          </p>
        </div>

        <div className="faq-list">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                className={`faq-item ${isOpen ? 'active' : ''}`}
                key={index}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <HelpCircle size={20} color="var(--primary-600)" />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown size={20} />
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
