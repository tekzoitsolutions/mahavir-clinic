import { CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import Button from './Button';
import { useSiteData } from '../context/SiteDataContext';

export default function Hero() {
  const { website, doctor, clinics, services } = useSiteData();
  const { hero, brand } = website;

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__brand-pill">
            <span>{brand.name}</span>
            <span>•</span>
            <span className="hero__brand-pill-accent">{doctor.experienceBadge}</span>
          </div>

          <h1 className="hero__heading">{hero.heading}</h1>
          <p className="hero__subheading">{hero.subheading}</p>

          <div className="hero__highlights">
            {hero.highlights.map((item) => (
              <span key={item} className="hero__highlight-chip">
                <CheckCircle2 size={16} />
                {item}
              </span>
            ))}
          </div>

          <div className="hero__actions">
            <Button to={hero.primaryCta.path} variant="lime">
              <PhoneCall size={18} />
              {hero.primaryCta.label}
            </Button>
            <Button to={hero.secondaryCta.path} variant="outline-light">
              {hero.secondaryCta.label}
              <ArrowRight size={18} />
            </Button>
          </div>

          <div className="hero__facts-bar">
            <div className="hero__fact-item">
              <strong>Since 1999</strong>
              <span>Clinical Orthopaedic Practice</span>
            </div>
            <div className="hero__fact-item">
              <strong>{clinics.length} Locations</strong>
              <span>Dedicated Clinic Centres</span>
            </div>
            <div className="hero__fact-item">
              <strong>{services.length} Services</strong>
              <span>Consultation to Rehab</span>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__photo-frame">
            <span className="hero__photo-badge">MS, MCh (Orthopaedics)</span>
            <img
              src={doctor.photo}
              alt={doctor.photoAlt}
              className="hero__photo"
            />
            <div className="hero__doctor-card">
              <div className="hero__doctor-name">{doctor.name}</div>
              <div className="hero__doctor-qual">{doctor.qualifications}</div>
              <div className="hero__doctor-exp">{doctor.experienceBadge}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
