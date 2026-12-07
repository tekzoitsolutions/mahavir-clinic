import { useMemo, useState } from 'react';
import { PhoneCall } from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/services.css';

export default function Services() {
  const { services } = useSiteData();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category)));
    return ['All', ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return services;
    return services.filter((s) => s.category === activeCategory);
  }, [activeCategory, services]);

  return (
    <div className="page-enter">
      <PageHead
        title="Expertise & Services | Mahavir Clinic – Dr. Ajay Rathod"
        description="Explore orthopaedic services at Mahavir Clinic: Orthopaedic Consultation, Knee & Hip Joint Surgery, Major Spine Surgeries, Physiotherapy, EMG/NCV Test, Diagnostics, Day Care, and Specialty Doctors on Call."
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'Expertise & Services' }]} />
          <span className="page-banner__eyebrow">Expertise & Services</span>
          <h1 className="page-banner__title">Comprehensive Orthopaedic & Allied Services</h1>
          <p className="page-banner__desc">
            From specialist consultation and joint replacement to spine surgery, EMG / NCV
            testing, diagnostics, day care, and physiotherapy.
          </p>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Clinical Specialties ({services.length})</span>
            <h2 className="section-title">Explore Our Clinical Services</h2>
            <p className="section-subtitle">
              Select a category below, expand “Learn More”, or click “Overview” on any card for
              further clinical details.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="services-filter-bar" role="tablist" aria-label="Filter services by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`services-filter-btn ${
                  activeCategory === cat ? 'services-filter-btn--active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-all-grid">
            {filteredServices.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                variant={idx % 3 === 1 ? 'teal' : 'light'}
                expandable
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="final-cta">
            <h2>Need Guidance on Orthopaedic Services?</h2>
            <p>
              Reach out to Mahavir Clinic for information on consultations, diagnostic support,
              physiotherapy, or Mediclaim confirmation.
            </p>
            <Button to="/contact" variant="lime">
              <PhoneCall size={17} />
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
