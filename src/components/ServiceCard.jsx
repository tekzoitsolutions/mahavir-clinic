import { useState } from 'react';
import {
  Stethoscope,
  Activity,
  ShieldCheck,
  Bone,
  HeartPulse,
  Zap,
  ScanLine,
  Building2,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Maximize2,
  X,
  PhoneCall
} from 'lucide-react';
import Button from './Button';
import '../styles/services.css';

const ICON_MAP = {
  Stethoscope,
  Activity,
  ShieldCheck,
  Bone,
  HeartPulse,
  Zap,
  ScanLine,
  Building2,
  UserCheck
};

export default function ServiceCard({
  service,
  variant = 'light',
  expandable = true
}) {
  const [expanded, setExpanded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const IconComponent = ICON_MAP[service.iconName] || Stethoscope;

  return (
    <>
      <article
        className={`service-card ${variant === 'teal' ? 'service-card--teal' : ''}`}
      >
        <div>
          <div className="service-card__top">
            <div className="service-card__icon">
              <IconComponent size={26} />
            </div>
            <span className="service-card__category">{service.category}</span>
          </div>

          <h3 className="service-card__title">{service.title}</h3>
          <p className="service-card__desc">{service.shortDescription}</p>

          {expandable && expanded && (
            <div className="service-card__details">{service.detailedInfo}</div>
          )}
        </div>

        {expandable && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
            <button
              type="button"
              className="service-card__toggle"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {expanded ? 'Show Less' : 'Learn More'}
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            <button
              type="button"
              className="service-card__toggle"
              onClick={() => setModalOpen(true)}
              aria-label={`Open full details for ${service.title}`}
              title="Open detailed view"
            >
              <Maximize2 size={14} />
              Overview
            </button>
          </div>
        )}
      </article>

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-${service.id}`}
          onClick={() => setModalOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close service details"
            >
              <X size={18} />
            </button>

            <span className="badge-teal" style={{ marginBottom: '0.85rem' }}>
              {service.category}
            </span>
            <h3 id={`modal-${service.id}`} style={{ fontSize: '1.5rem', color: 'var(--color-teal)' }}>
              {service.title}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
              {service.shortDescription}
            </p>
            <div
              style={{
                backgroundColor: 'var(--color-grey)',
                borderLeft: '4px solid var(--color-lime)',
                padding: '1rem 1.15rem',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.5rem',
                fontSize: '0.96rem'
              }}
            >
              {service.detailedInfo}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button to="/contact" variant="primary" size="sm" onClick={() => setModalOpen(false)}>
                <PhoneCall size={15} />
                Contact Clinic
              </Button>
              <Button to="/clinics" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                View Clinic Locations
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
