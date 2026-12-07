import { Info, PhoneCall, Settings } from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import ClinicCard from '../components/ClinicCard';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/clinics.css';

const CLINIC_THEMES = [
  { theme: 'white', reverse: false },
  { theme: 'grey', reverse: true },
  { theme: 'teal', reverse: false }
];

export default function Clinics() {
  const { clinics } = useSiteData();

  return (
    <div className="page-enter">
      <PageHead
        title="Our Clinics (Three Locations) | Mahavir Clinic – Dr. Ajay Rathod"
        description="Explore all three Mahavir Clinic locations, placeholder address/timing slots, map integration placeholders, and clinic contact guidance."
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'Our Clinics' }]} />
          <span className="page-banner__eyebrow">Our Clinics</span>
          <h1 className="page-banner__title">Three Mahavir Clinic Locations</h1>
          <p className="page-banner__desc">
            Orthopaedic care accessible across three dedicated clinic locations. Manage or
            update clinic details instantly in the Admin Panel or in{' '}
            <code>src/data/clinicsData.js</code>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="clinics-notice" role="note" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', flex: '1 1 520px' }}>
              <Info size={22} />
              <div>
                <strong style={{ display: 'block', color: 'var(--color-teal)', marginBottom: '0.2rem' }}>
                  Clinic Information & Live Updates
                </strong>
                <span style={{ fontSize: '0.94rem' }}>
                  Verified clinic names, street addresses, consultation timings, Google Maps links,
                  and telephone numbers can be updated via the Admin Panel. The “Call Clinic”
                  action activates automatically once a verified number is enabled.
                </span>
              </div>
            </div>
            <Button to="/admin" variant="outline" size="sm">
              <Settings size={15} />
              Edit in Admin Panel
            </Button>
          </div>

          {clinics.map((clinic, index) => {
            const layout = CLINIC_THEMES[index % CLINIC_THEMES.length];
            return (
              <ClinicCard
                key={clinic.id}
                clinic={clinic}
                mode="detailed"
                theme={layout.theme}
                reverse={layout.reverse}
              />
            );
          })}

          <div className="final-cta" style={{ marginTop: '3rem' }}>
            <h2>Questions About Any Clinic Location?</h2>
            <p>
              Visit our Contact Us page to send an enquiry or view consolidated clinic details.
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
