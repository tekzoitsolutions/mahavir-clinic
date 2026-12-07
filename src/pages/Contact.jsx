import { useState } from 'react';
import { Phone, Mail, Clock, MapPin, Map, ChevronDown, ChevronUp } from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import ContactForm from '../components/ContactForm';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/contact.css';

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
  const { website, clinics } = useSiteData();
  const { contactInfo, faqs } = website;

  return (
    <div className="page-enter">
      <PageHead
        title="Contact Us | Mahavir Clinic – Dr. Ajay Rathod"
        description="Contact Mahavir Clinic – Dr. Ajay Rathod. View clinic placeholder locations, map placeholders, general contact information, FAQs, and enquiry form."
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'Contact Us' }]} />
          <span className="page-banner__eyebrow">Contact Us</span>
          <h1 className="page-banner__title">Get in Touch with Mahavir Clinic</h1>
          <p className="page-banner__desc">{contactInfo.intro}</p>
        </div>
      </section>

      {/* Contact Info + Enquiry Form */}
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-info-card">
            <span className="badge-lime" style={{ marginBottom: '0.85rem' }}>
              Mahavir Clinic Information
            </span>
            <h2 style={{ fontSize: '1.65rem', marginBottom: '0.6rem' }}>
              Direct Contact Details
            </h2>
            <p>
              Dr. Ajay Rathod (MS, MCh Orthopaedics) • Orthopaedic Practice Since 1999.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <Phone size={20} />
                <div>
                  <strong>Contact Number</strong>
                  <span>{contactInfo.generalPhone}</span>
                </div>
              </div>

              <div className="contact-item">
                <Mail size={20} />
                <div>
                  <strong>Email Address</strong>
                  <span>{contactInfo.email}</span>
                </div>
              </div>

              <div className="contact-item">
                <Clock size={20} />
                <div>
                  <strong>Clinic Timings</strong>
                  <span>{contactInfo.workingNote}</span>
                </div>
              </div>

              <div className="contact-item">
                <MapPin size={20} />
                <div>
                  <strong>Clinic Network</strong>
                  <span>{clinics.length} Mahavir Clinic Locations (See directory below)</span>
                </div>
              </div>
            </div>
          </aside>

          <ContactForm />
        </div>
      </section>

      {/* Three Clinic Locations & Maps */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Three Clinic Locations</span>
            <h2 className="section-title">Addresses & Google Maps Placeholders</h2>
            <p className="section-subtitle">
              Each clinic card below updates dynamically from our clinic directory data.
            </p>
            <div className="lime-accent-bar" />
          </div>

          <div className="contact-clinics-grid">
            {clinics.map((clinic) => (
              <article key={clinic.id} className="card contact-clinic-box">
                <span className="badge-teal" style={{ alignSelf: 'flex-start' }}>
                  {clinic.badge}
                </span>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>{clinic.name}</h3>

                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
                  <strong>Address:</strong> {clinic.address}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
                  <strong>Phone:</strong> {clinic.phone}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                  <strong>Timings:</strong> {clinic.timings}
                </p>

                <div className="clinic-map-placeholder" style={{ padding: '1rem' }}>
                  <Map size={20} />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    {clinic.mapPlaceholderLabel}
                  </span>
                </div>

                <Button to={`/clinics#${clinic.id}`} variant="outline" size="sm">
                  View Full Clinic Card
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Patient Information</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="lime-accent-bar" />
          </div>

          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
