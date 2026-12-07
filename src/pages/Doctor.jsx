import { Award, BriefcaseMedical, PhoneCall } from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import DoctorProfile from '../components/DoctorProfile';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/doctor.css';

export default function Doctor() {
  const { doctor } = useSiteData();

  return (
    <div className="page-enter">
      <PageHead
        title={`${doctor.name} (${doctor.qualifications}) | Mahavir Clinic`}
        description={`Profile of ${doctor.name}, ${doctor.qualifications}, ${doctor.experienceBadge}. Specializing in Orthopaedic Consultation, Knee & Hip Joint Surgery, and Major Spine Surgeries.`}
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'Doctor Profile' }]} />
          <span className="page-banner__eyebrow">Doctor Profile</span>
          <h1 className="page-banner__title">{doctor.name}</h1>
          <p className="page-banner__desc">
            {doctor.qualifications} • {doctor.experienceBadge}
          </p>
        </div>
      </section>

      {/* Main Profile Card */}
      <section className="section">
        <div className="container">
          <DoctorProfile mode="full" />
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Clinical Focus</span>
            <h2 className="section-title">Areas of Orthopaedic Expertise</h2>
            <p className="section-subtitle">{doctor.experienceSummary}</p>
            <div className="lime-accent-bar" />
          </div>

          <div className="doctor-expertise-grid">
            {doctor.specializations.map((item) => (
              <article key={item.id} className="card doctor-expertise-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.55rem' }}>
                  <BriefcaseMedical size={20} style={{ color: 'var(--color-teal)' }} />
                  <h3 style={{ marginBottom: 0, fontSize: '1.18rem' }}>{item.title}</h3>
                </div>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Information */}
      <section className="section section--teal">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Consultation Information</span>
            <h2 className="section-title">Practice & Consultation Overview</h2>
            <p className="section-subtitle">
              Details regarding qualifications, practice continuity, and clinic consultation
              guidance.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="doctor-consultation-grid">
            <div className="consultation-info-item">
              <div className="consultation-info-item__label">Qualifications</div>
              <p className="consultation-info-item__value">
                <Award size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.4rem' }} />
                {doctor.qualifications}
              </p>
            </div>

            {doctor.consultationInfo.map((info) => (
              <div key={info.label} className="consultation-info-item">
                <div className="consultation-info-item__label">{info.label}</div>
                <p className="consultation-info-item__value">{info.value}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/contact" variant="lime">
              <PhoneCall size={17} />
              Contact Clinic
            </Button>
            <Button to="/clinics" variant="outline-light">
              View Three Clinic Locations
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
