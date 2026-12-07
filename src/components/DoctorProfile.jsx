import { CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import Button from './Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/doctor.css';

export default function DoctorProfile({ mode = 'preview' }) {
  const { doctor } = useSiteData();

  return (
    <div className="doctor-profile-card">
      <div className="doctor-profile__photo-wrap">
        <img
          src={doctor.photo}
          alt={doctor.photoAlt}
          className="doctor-profile__photo"
        />
        {doctor.isPlaceholderPhoto && (
          <p className="doctor-profile__placeholder-note">
            Replaceable professional portrait placeholder — update in{' '}
            <code>src/data/doctorData.js</code>
          </p>
        )}
      </div>

      <div>
        <span className="badge-lime" style={{ marginBottom: '0.85rem' }}>
          {doctor.experienceBadge}
        </span>

        <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', marginBottom: '0.35rem' }}>
          {doctor.name}
        </h2>
        <div className="doctor-profile__qual">{doctor.qualifications}</div>

        {mode === 'preview' ? (
          <p style={{ color: 'var(--color-text-muted)' }}>{doctor.shortBio}</p>
        ) : (
          doctor.fullIntroduction.map((paragraph, idx) => (
            <p key={idx} style={{ color: 'var(--color-text-muted)' }}>
              {paragraph}
            </p>
          ))
        )}

        <div className="doctor-profile__specs-list">
          {doctor.specializations.map((spec) => (
            <div key={spec.id} className="doctor-profile__spec-pill">
              <CheckCircle2 size={17} />
              <span>{spec.title}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          {mode === 'preview' ? (
            <Button to="/doctor" variant="primary">
              View Doctor Profile
              <ArrowRight size={17} />
            </Button>
          ) : (
            <Button to="/contact" variant="primary">
              <PhoneCall size={17} />
              Contact Clinic
            </Button>
          )}

          <Button to="/services" variant="outline">
            View Expertise & Services
          </Button>
        </div>
      </div>
    </div>
  );
}
