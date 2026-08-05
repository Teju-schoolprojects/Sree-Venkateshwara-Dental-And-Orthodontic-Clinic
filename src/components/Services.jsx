import React from 'react';
import { Smile, Shield, Activity, Sparkles, Stethoscope, ArrowRight, CheckCircle2 } from 'lucide-react';

export const CLINIC_SERVICES = [
  {
    id: 'periodontics',
    title: 'Bleeding Gums & Periodontal Care',
    icon: Activity,
    badge: 'Specialized Treatment',
    image: './assets/services/bleeding_gums.jpg',
    desc: 'Expert care for bleeding gums, gingivitis, and periodontitis to restore healthy gum tissue and prevent tooth loss.',
    points: ['Deep scaling & root planing', 'Bleeding gum therapy', 'Gum recession prevention', 'Periodontal health maintenance']
  },
  {
    id: 'orthodontics',
    title: 'Orthodontic Treatments (Braces & Aligners)',
    icon: Smile,
    badge: 'Smile Alignment',
    image: './assets/services/orthodontics.jpg',
    desc: 'Transform your smile with aesthetic ceramic braces, metal braces, and clear invisible aligners for children and adults.',
    points: ['Metal & Ceramic Braces', 'Clear Invisible Aligners', 'Bite correction & jaw alignment', 'Custom teeth straightening']
  },
  {
    id: 'consultation',
    title: 'Comprehensive Dental Consultation',
    icon: Stethoscope,
    badge: 'First Visit Friendly',
    image: './assets/services/surgery.jpg',
    desc: 'Thorough oral exams, intra-oral assessments, digital 3D X-rays, and customized treatment plans for all age groups.',
    points: ['Full mouth evaluation', 'Preventive care strategy', 'Painless digital assessment', 'Personalized treatment plan']
  },
  {
    id: 'implants',
    title: 'Dental Implants & Restoration',
    icon: Shield,
    badge: 'Permanent Solution',
    image: './assets/services/implants.jpg',
    desc: 'State-of-the-art computer-guided 3D tooth replacement that looks, feels, and functions like natural teeth.',
    points: ['Single & multi-tooth implants', 'Full arch restoration', 'Crown & bridge placement', 'Natural aesthetic match']
  },
  {
    id: 'surgery',
    title: 'Oral & Dental Surgery',
    icon: Sparkles,
    badge: 'Painless Procedures',
    image: './assets/services/surgery.jpg',
    desc: 'Safe, minimally invasive surgical procedures using advanced diagnostic imaging and local anesthesia.',
    points: ['Impacted wisdom tooth extraction', 'Root canal therapy', 'Trauma & emergency surgery', 'Painless local anesthesia']
  },
  {
    id: 'cosmetic',
    title: 'Preventive & Cosmetic Dentistry',
    icon: Smile,
    badge: 'Aesthetic Enhancement',
    image: './assets/services/cosmetic.jpg',
    desc: 'Brighten and enhance your teeth with digital smile design, professional whitening, veneers, and aesthetic restoration.',
    points: ['Digital smile design', 'Laser teeth whitening', 'Composite tooth bonding', 'Dental polishing & cleaning']
  }
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Comprehensive Care</div>
          <h2 className="section-title">World-Class Dental Treatments in Koppal</h2>
          <p className="section-subtitle">
            From routine dental consultations and bleeding gum care to complex orthodontic alignment and oral surgery, we deliver personalized dental solutions.
          </p>
        </div>

        <div className="services-grid">
          {CLINIC_SERVICES.map((service) => {
            const IconComp = service.icon;
            return (
              <div className="service-card" key={service.id}>
                {/* Service Visual Header Image */}
                <div className="service-image-box">
                  <img src={service.image} alt={service.title} />
                  <div className="service-badge-pill">
                    <span>{service.badge}</span>
                  </div>
                </div>

                <div className="service-card-body">
                  <div className="service-header-row">
                    <div className="service-icon-box">
                      <IconComp size={24} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                  </div>

                  <p className="service-desc">{service.desc}</p>

                  <ul className="service-features">
                    {service.points.map((pt, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-card-footer">
                    <button
                      className="service-link"
                      onClick={() => onSelectService(service.title)}
                    >
                      <span>Book Treatment</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
