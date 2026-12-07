import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Settings } from 'lucide-react';
import ClinicLogoMark from '../assets/icons/ClinicLogoMark';
import { useSiteData } from '../context/SiteDataContext';

export default function Footer() {
  const { website, doctor, services, clinics } = useSiteData();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <ClinicLogoMark size={42} />
            <div>
              <div className="footer-brand__title">{website.brand.name}</div>
              <div className="footer-brand__hindi">{website.brand.hindiName}</div>
            </div>
          </div>

          <p className="footer-intro">
            Led by <strong>{doctor.name}</strong> ({doctor.qualifications}), delivering
            patient-focused orthopaedic consultation, joint replacement, spine surgery, and
            rehabilitation care since 1999.
          </p>

          <div className="footer-socials" aria-label="Social Media Placeholders">
            {website.socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                onClick={(e) => {
                  if (item.isPlaceholder) e.preventDefault();
                }}
                className="footer-social-link"
                title={item.isPlaceholder ? `${item.name} link pending` : item.name}
              >
                {item.name}
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            {website.navigation.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/admin">Admin Panel</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Medical Services</h3>
          <ul className="footer-links">
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link to="/services">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Our Clinics & Contact</h3>
          <ul className="footer-clinic-list">
            {clinics.map((clinic) => (
              <li key={clinic.id} className="footer-clinic-item">
                <strong>{clinic.name}</strong>
                <span>{clinic.address}</span>
              </li>
            ))}
          </ul>

          <div className="footer-contact-list">
            <div className="footer-contact-row">
              <Phone size={16} />
              <span>{website.contactInfo.generalPhone}</span>
            </div>
            <div className="footer-contact-row">
              <Mail size={16} />
              <span>{website.contactInfo.email}</span>
            </div>
            <div className="footer-contact-row">
              <MapPin size={16} />
              <Link to="/clinics" style={{ textDecoration: 'underline', color: '#B5D900' }}>
                View All Three Clinic Locations
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{website.brand.copyright}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span>Orthopaedic Practice Since 1999</span>
          <Link to="/admin" className="footer-admin-link">
            <Settings size={14} />
            Manage Content (Admin Panel)
          </Link>
        </div>
      </div>
    </footer>
  );
}
