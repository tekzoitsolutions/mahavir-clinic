import {
  History,
  Target,
  Eye,
  Building2,
  ShieldCheck,
  Stethoscope,
  ScanLine,
  HeartPulse,
  ArrowRight
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/about.css';

const FACILITY_ICONS = [Stethoscope, HeartPulse, ScanLine, Building2];

export default function About() {
  const { website } = useSiteData();
  const { about, welcome } = website;

  return (
    <div className="page-enter">
      <PageHead
        title="About Us | Mahavir Clinic – Dr. Ajay Rathod"
        description="Learn about Mahavir Clinic, our history since 1999, patient-focused orthopaedic care, facilities, and Mediclaim guidance."
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          <span className="page-banner__eyebrow">About Mahavir Clinic</span>
          <h1 className="page-banner__title">Trusted Orthopaedic Care Since 1999</h1>
          <p className="page-banner__desc">
            Compassionate, evidence-based bone, joint, and spine care led by Dr. Ajay Rathod
            (MS, MCh Orthopaedics).
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container about-intro-grid">
          <div>
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title">{about.introHeading}</h2>
            <div className="lime-accent-bar" style={{ marginBottom: '1.25rem' }} />
            {about.introParagraphs.map((para, idx) => (
              <p key={idx} style={{ color: 'var(--color-text-muted)', fontSize: '1.03rem' }}>
                {para}
              </p>
            ))}

            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <Button to="/doctor" variant="primary">
                Meet Dr. Ajay Rathod
                <ArrowRight size={17} />
              </Button>
              <Button to="/clinics" variant="outline">
                Our Three Clinics
              </Button>
            </div>
          </div>

          <div className="about-intro-media">
            <img src={welcome.image} alt={welcome.imageAlt} />
          </div>
        </div>
      </section>

      {/* History, Mission & Vision */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Our Foundation</span>
            <h2 className="section-title">Background, Mission & Vision</h2>
            <div className="lime-accent-bar" />
          </div>

          <div className="about-mv-grid">
            <article className="card about-mv-card">
              <div className="about-mv-icon">
                <History size={24} />
              </div>
              <h3>{about.history.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
                {about.history.description}
              </p>
            </article>

            <article className="card about-mv-card about-mv-card--accent">
              <div className="about-mv-icon">
                <Target size={24} />
              </div>
              <h3>{about.mission.title}</h3>
              <p style={{ marginBottom: 0 }}>{about.mission.description}</p>
            </article>

            <article className="card about-mv-card">
              <div className="about-mv-icon">
                <Eye size={24} />
              </div>
              <h3>{about.vision.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
                {about.vision.description}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Patient-Focused Treatment Approach */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Care Philosophy</span>
            <h2 className="section-title">Patient-Focused Treatment Approach</h2>
            <p className="section-subtitle">
              Every patient journey is guided by clear communication, careful diagnosis, and
              recovery-oriented follow-up.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="approach-grid">
            {about.patientApproach.map((item, idx) => (
              <article key={item.title} className="card approach-card">
                <span className="approach-card__step">0{idx + 1}</span>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Facilities & Infrastructure + Mediclaim */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Infrastructure & Support</span>
            <h2 className="section-title">Medical Facilities & Treatment Infrastructure</h2>
            <p className="section-subtitle">{about.infrastructureNote}</p>
            <div className="lime-accent-bar" />
          </div>

          <div className="facilities-grid">
            {about.facilities.map((facility, idx) => {
              const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
              return (
                <article key={facility.title} className="card facility-card">
                  <div className="facility-card__icon">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.12rem' }}>{facility.title}</h3>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
                      {facility.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mediclaim-box">
            <div className="mediclaim-box__icon">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h3 style={{ color: 'var(--color-teal)', marginBottom: '0.4rem' }}>
                {about.mediclaimNote.title}
              </h3>
              <p style={{ marginBottom: 0, color: 'var(--color-text)' }}>
                {about.mediclaimNote.description}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
