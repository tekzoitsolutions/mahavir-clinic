import {
  Stethoscope,
  Activity,
  Bone,
  HeartPulse,
  CheckCircle2,
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Hero from '../components/Hero';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import DoctorProfile from '../components/DoctorProfile';
import ClinicCard from '../components/ClinicCard';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/home.css';

const QUICK_HIGHLIGHTS = [
  {
    id: 'qh-1',
    title: 'Orthopaedic Consultation',
    description: 'Comprehensive bone, joint, and musculoskeletal assessment.',
    Icon: Stethoscope
  },
  {
    id: 'qh-2',
    title: 'Knee & Hip Joint Surgery',
    description: 'Specialized joint replacement and reconstructive surgical care.',
    Icon: Activity
  },
  {
    id: 'qh-3',
    title: 'Spine Surgery',
    description: 'Targeted surgical evaluation for complex spinal disorders.',
    Icon: Bone
  },
  {
    id: 'qh-4',
    title: 'Physiotherapy',
    description: 'Structured rehabilitation for pain relief and functional mobility.',
    Icon: HeartPulse
  }
];

export default function Home() {
  const { website, services, clinics } = useSiteData();
  const { welcome, finalCta } = website;
  const featuredServices = services.filter((s) => s.featured);

  return (
    <div className="page-enter">
      <PageHead
        title="Mahavir Clinic – Dr. Ajay Rathod | Expert Orthopaedic Care"
        description="Mahavir Clinic – Dr. Ajay Rathod (MS, MCh Orthopaedics). Experienced orthopaedic consultation, knee & hip joint surgery, spine care, and physiotherapy since 1999."
      />

      <Hero />

      {/* Quick Highlights */}
      <section className="highlights-strip" aria-label="Core Orthopaedic Highlights">
        <div className="container">
          <div className="highlights-grid">
            {QUICK_HIGHLIGHTS.map(({ id, title, description, Icon }) => (
              <div key={id} className="highlight-card">
                <div className="highlight-card__icon">
                  <Icon size={24} />
                </div>
                <h2 className="highlight-card__title">{title}</h2>
                <p className="highlight-card__desc">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome to Mahavir Clinic */}
      <section className="section">
        <div className="container welcome-grid">
          <div className="welcome-media">
            <img
              src={welcome.image}
              alt={welcome.imageAlt}
              className="welcome-media__img"
              loading="lazy"
            />
            <div className="welcome-media__badge">
              <strong>Since 1999</strong>
              <span>Orthopaedic Practice</span>
            </div>
          </div>

          <div>
            <span className="section-eyebrow">{welcome.eyebrow}</span>
            <h2 className="section-title">{welcome.heading}</h2>
            <div className="lime-accent-bar" style={{ marginBottom: '1.25rem' }} />
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem' }}>
              {welcome.description}
            </p>

            <ul className="welcome-points">
              {welcome.highlights.map((point) => (
                <li key={point} className="welcome-point">
                  <CheckCircle2 size={19} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Button to={welcome.ctaPath} variant="primary">
              {welcome.ctaLabel}
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Medical Expertise</span>
            <h2 className="section-title">Featured Orthopaedic Services</h2>
            <p className="section-subtitle">
              Focused clinical evaluation, joint and spine surgical care, diagnostics, and
              guided physiotherapy under one roof.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="services-grid">
            {featuredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                variant={index === 1 ? 'teal' : 'light'}
              />
            ))}
          </div>

          <div className="section-cta-row">
            <Button to="/services" variant="teal">
              Explore All {services.length} Services
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Doctor Introduction */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Medical Leadership</span>
            <h2 className="section-title">Meet Our Orthopaedic Specialist</h2>
            <div className="lime-accent-bar" />
          </div>

          <DoctorProfile mode="preview" />
        </div>
      </section>

      {/* Our Clinics Preview */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Three Clinic Locations</span>
            <h2 className="section-title">Accessible Care Across Three Centres</h2>
            <p className="section-subtitle">
              Mahavir Clinic serves patients across three clinic locations. Verified addresses
              and timings are managed centrally and updated as confirmed.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="clinics-preview-grid">
            {clinics.map((clinic) => (
              <ClinicCard key={clinic.id} clinic={clinic} mode="preview" />
            ))}
          </div>

          <div className="section-cta-row">
            <Button to="/clinics" variant="primary">
              View All Clinics
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section">
        <div className="container">
          <div className="final-cta">
            <h2>{finalCta.heading}</h2>
            <p>{finalCta.description}</p>
            <Button to={finalCta.buttonPath} variant="lime">
              <PhoneCall size={17} />
              {finalCta.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
