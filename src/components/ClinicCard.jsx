import { MapPin, Phone, Clock, Navigation, Map } from 'lucide-react';
import Button from './Button';
import '../styles/clinics.css';

/**
 * Displays a clinic card either in compact 'preview' mode (Home) or 'detailed' section mode (Clinics page).
 */
export default function ClinicCard({
  clinic,
  mode = 'preview',
  theme = 'white',
  reverse = false
}) {
  const hasMapLink = Boolean(clinic.mapsUrl && clinic.mapsUrl.trim());
  const hasVerifiedPhone = Boolean(clinic.phoneVerified && clinic.phone);

  if (mode === 'preview') {
    return (
      <article className="card clinic-preview-card">
        <img
          src={clinic.photo}
          alt={clinic.photoAlt}
          className="clinic-preview-card__img"
          loading="lazy"
        />
        <div className="clinic-preview-card__body">
          <span className="badge-teal" style={{ alignSelf: 'flex-start' }}>
            {clinic.badge}
          </span>
          <h3 style={{ fontSize: '1.12rem', marginBottom: '0.15rem' }}>{clinic.name}</h3>
          <div className="clinic-preview-card__meta">
            <MapPin size={16} />
            <span>{clinic.address}</span>
          </div>
          <div className="clinic-preview-card__meta">
            <Clock size={16} />
            <span>{clinic.timings}</span>
          </div>
          <div className="clinic-preview-card__meta">
            <Phone size={16} />
            <span>{clinic.phone}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section
      id={clinic.id}
      className={`clinic-detail-section clinic-detail-section--${theme}`}
      aria-labelledby={`${clinic.id}-heading`}
    >
      <div className={`clinic-detail-grid ${reverse ? 'clinic-detail-grid--reverse' : ''}`}>
        <div className="clinic-detail-media">
          <img
            src={clinic.photo}
            alt={clinic.photoAlt}
            className="clinic-detail-photo"
            loading="lazy"
          />

          <div className="clinic-map-placeholder" aria-label="Google Maps Location Placeholder">
            <Map size={24} />
            <strong>Google Maps Integration Ready</strong>
            <span style={{ fontSize: '0.86rem' }}>
              {hasMapLink ? 'Map link configured' : clinic.mapPlaceholderLabel}
            </span>
          </div>
        </div>

        <div className="clinic-detail-info">
          <div>
            <span className="badge-lime" style={{ marginBottom: '0.85rem' }}>
              {clinic.badge} • {clinic.facilitiesHighlight}
            </span>
            <h2 id={`${clinic.id}-heading`} style={{ fontSize: '1.65rem', marginBottom: '1rem' }}>
              {clinic.name}
            </h2>

            <div className="clinic-info-rows">
              <div className="clinic-info-row">
                <MapPin size={20} />
                <div>
                  <span className="clinic-info-row__label">Complete Address</span>
                  <span className="clinic-info-row__val">{clinic.address}</span>
                </div>
              </div>

              <div className="clinic-info-row">
                <Phone size={20} />
                <div>
                  <span className="clinic-info-row__label">Contact Number</span>
                  <span className="clinic-info-row__val">{clinic.phone}</span>
                </div>
              </div>

              <div className="clinic-info-row">
                <Clock size={20} />
                <div>
                  <span className="clinic-info-row__label">Clinic Timings</span>
                  <span className="clinic-info-row__val">{clinic.timings}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="clinic-actions">
            {hasMapLink ? (
              <Button
                href={clinic.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant={theme === 'teal' ? 'lime' : 'primary'}
              >
                <Navigation size={16} />
                Get Directions
              </Button>
            ) : (
              <Button
                variant={theme === 'teal' ? 'lime' : 'primary'}
                disabled
                title="Google Maps link will activate once clinic coordinates are supplied"
              >
                <Navigation size={16} />
                Get Directions (Map Pending)
              </Button>
            )}

            {hasVerifiedPhone ? (
              <Button
                href={`tel:${clinic.phone.replace(/\s+/g, '')}`}
                variant={theme === 'teal' ? 'outline-light' : 'outline'}
              >
                <Phone size={16} />
                Call Clinic
              </Button>
            ) : (
              <span className="clinic-phone-pending">
                Call Clinic button activates once verified number is supplied
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
