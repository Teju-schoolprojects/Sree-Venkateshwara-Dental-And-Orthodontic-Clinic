import React, { useState } from 'react';
import { AlertCircle, CheckCircle, ArrowRight, HelpCircle, Calendar } from 'lucide-react';

const SYMPTOMS_DATA = [
  {
    id: 'bleeding-gums',
    label: 'Bleeding gums while brushing or flossing',
    urgency: 'moderate',
    urgencyLabel: 'Moderate Priority Care Needed',
    title: 'Early Stage Periodontitis / Gingivitis',
    explanation: 'Bleeding gums are an early indicator of bacterial plaque accumulation leading to gum inflammation. Left untreated, it can cause gum recession and bone loss around teeth.',
    treatment: 'Bleeding Gums & Periodontal Care',
    advice: 'Schedule a periodontal evaluation and deep cleaning with Dr. Anand Kumar to arrest gum bleeding and protect tooth attachment.'
  },
  {
    id: 'crooked-teeth',
    label: 'Crooked, overlapping, or gapped teeth',
    urgency: 'routine',
    urgencyLabel: 'Elective / Alignment Care',
    title: 'Orthodontic Malocclusion',
    explanation: 'Misaligned teeth not only impact smile confidence but can also make oral hygiene challenging, increasing plaque buildup and uneven jaw wear.',
    treatment: 'Orthodontic Treatments (Braces & Aligners)',
    advice: 'An orthodontic consultation will determine whether modern ceramic braces or invisible aligners suit your bite correction.'
  },
  {
    id: 'toothache',
    label: 'Severe or throbbing tooth pain when chewing',
    urgency: 'urgent',
    urgencyLabel: 'High Priority / Urgent Care',
    title: 'Deep Cavity or Pulpal Infection',
    explanation: 'Persistent toothache often indicates inflammation reaching the inner tooth nerve, requiring prompt treatment to prevent spread of infection.',
    treatment: 'Oral & Dental Surgery',
    advice: 'Immediate dental consultation recommended. Root canal therapy or targeted extraction can relieve pain quickly.'
  },
  {
    id: 'sensitivity',
    label: 'Sharp sensitivity to ice water or hot liquids',
    urgency: 'moderate',
    urgencyLabel: 'Moderate Care Recommended',
    title: 'Enamel Erosion or Exposed Root Surfaces',
    explanation: 'Enamel wear or receding gums expose dentin tubules, causing nerve sensitivity to hot or cold temperatures.',
    treatment: 'Comprehensive Dental Consultation',
    advice: 'A routine checkup can apply desensitizing fluoride varnishes or restorative fillings to protect exposed dentin.'
  },
  {
    id: 'bad-breath',
    label: 'Persistent bad breath (halitosis) or swollen gums',
    urgency: 'moderate',
    urgencyLabel: 'Moderate Care Recommended',
    title: 'Periodontal Plaque Accumulation',
    explanation: 'Volatile sulfur compounds produced by bacteria hidden in deep gum pockets or calculus are the primary cause of chronic bad breath.',
    treatment: 'Bleeding Gums & Periodontal Care',
    advice: 'Professional ultrasonic scaling and deep gum pocket irrigation effectively eliminate deep-seated bacteria.'
  }
];

export default function SymptomChecker({ onBookWithService }) {
  const [selectedSymptom, setSelectedSymptom] = useState(SYMPTOMS_DATA[0]);

  return (
    <section id="symptom-checker" className="checker-section">
      <div className="container">
        <div className="checker-container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="section-tag" style={{ background: 'rgba(13,148,136,0.2)', color: '#5eead4', borderColor: 'var(--primary-500)' }}>
              Interactive Assessment
            </div>
            <h2 className="checker-title">Dental & Gum Health Assessment</h2>
            <p className="checker-desc">
              Select your symptoms below to get an instant clinical explanation and recommended treatment options at our Koppal clinic.
            </p>
          </div>

          <div className="checker-grid">
            {/* Left: Selector buttons */}
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--slate-200)' }}>
                1. Select what you are experiencing:
              </h3>
              <div className="symptoms-selector">
                {SYMPTOMS_DATA.map((sym) => (
                  <button
                    key={sym.id}
                    className={`symptom-btn ${selectedSymptom.id === sym.id ? 'selected' : ''}`}
                    onClick={() => setSelectedSymptom(sym)}
                  >
                    <HelpCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{sym.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Assessment Result Card */}
            <div className="checker-result-box">
              <div>
                <div className={`result-badge ${selectedSymptom.urgency}`}>
                  <AlertCircle size={14} />
                  <span>{selectedSymptom.urgencyLabel}</span>
                </div>

                <h3 className="result-title">{selectedSymptom.title}</h3>
                <p className="result-explanation">{selectedSymptom.explanation}</p>

                <div className="result-treatment-tag">
                  <h5>Recommended Specialty</h5>
                  <p>{selectedSymptom.treatment}</p>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--slate-300)', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                  💡 <strong>Advice:</strong> {selectedSymptom.advice}
                </p>
              </div>

              <button
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => onBookWithService(selectedSymptom.treatment)}
              >
                <Calendar size={18} />
                <span>Book Appointment for {selectedSymptom.treatment}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
