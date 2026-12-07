import { useState } from 'react';
import {
  LayoutDashboard,
  MapPin,
  Stethoscope,
  UserRound,
  Inbox,
  Download,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/admin.css';

const TABS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'clinics', label: 'Clinics Manager', icon: MapPin },
  { id: 'services', label: 'Services Manager', icon: Stethoscope },
  { id: 'doctor-about', label: 'Doctor & About', icon: UserRound },
  { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
  { id: 'backup', label: 'Export & Reset', icon: Download }
];

const AVAILABLE_ICONS = [
  'Stethoscope',
  'Activity',
  'ShieldCheck',
  'Bone',
  'HeartPulse',
  'Zap',
  'ScanLine',
  'Building2',
  'UserCheck'
];

export default function Admin() {
  const {
    website,
    doctor,
    services,
    clinics,
    enquiries,
    updateClinic,
    updateService,
    addService,
    deleteService,
    updateDoctor,
    updateAbout,
    updateContactInfo,
    toggleEnquiryStatus,
    deleteEnquiry,
    clearEnquiries,
    resetAllData
  } = useSiteData();

  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState('');
  const [newService, setNewService] = useState({
    title: '',
    category: 'Orthopaedic Care',
    iconName: 'Stethoscope',
    shortDescription: '',
    detailedInfo: '',
    featured: false
  });
  const [enquiryFilter, setEnquiryFilter] = useState('All');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newService.title.trim() || !newService.shortDescription.trim()) return;
    addService({
      ...newService,
      shortTitle: newService.title.trim()
    });
    setNewService({
      title: '',
      category: 'Orthopaedic Care',
      iconName: 'Stethoscope',
      shortDescription: '',
      detailedInfo: '',
      featured: false
    });
    notify('New service added and saved locally.');
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      website,
      doctor,
      services,
      clinics,
      enquiries
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mahavir-clinic-site-data.json';
    link.click();
    URL.revokeObjectURL(url);
    notify('Site configuration exported as JSON.');
  };

  const verifiedClinicsCount = clinics.filter((c) => c.phoneVerified).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;

  const filteredEnquiries = enquiries.filter((e) => {
    if (enquiryFilter === 'All') return true;
    return e.status === enquiryFilter;
  });

  return (
    <div className="page-enter">
      <PageHead
        title="Admin Panel | Mahavir Clinic Content Manager"
        description="Frontend Content Management Admin Panel for Mahavir Clinic – manage clinic locations, services, doctor profile, and contact enquiries."
      />

      <section className="page-banner">
        <div className="container page-banner__inner">
          <Breadcrumb items={[{ label: 'Admin Panel' }]} />
          <span className="page-banner__eyebrow">Frontend Content Manager</span>
          <h1 className="page-banner__title">Mahavir Clinic Admin Panel</h1>
          <p className="page-banner__desc">
            Edit clinic details, manage orthopaedic services, update doctor & About copy, and
            review locally validated enquiries. Changes apply immediately across all pages via
            browser storage.
          </p>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container admin-shell">
          <aside className="admin-sidebar" aria-label="Admin Sections">
            <div className="admin-sidebar__title">Management Modules</div>
            <div className="admin-nav">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const count =
                  tab.id === 'clinics'
                    ? clinics.length
                    : tab.id === 'services'
                      ? services.length
                      : tab.id === 'enquiries'
                        ? enquiries.length
                        : null;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`admin-nav-btn ${
                      activeTab === tab.id ? 'admin-nav-btn--active' : ''
                    }`}
                  >
                    <span className="admin-nav-btn__left">
                      <Icon size={17} />
                      <span>{tab.label}</span>
                    </span>
                    {count !== null && <span className="admin-nav-count">{count}</span>}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="admin-main">
            {toast && (
              <div className="admin-status-toast" role="status">
                <CheckCircle2 size={16} />
                <span>{toast}</span>
              </div>
            )}

            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="admin-panel-card">
                <div className="admin-panel-header">
                  <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>Dashboard Overview</h2>
                    <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                      Live status of Mahavir Clinic website content (persisted in browser localStorage).
                    </p>
                  </div>
                  <Button to="/" variant="outline" size="sm">
                    <ExternalLink size={15} />
                    View Live Site
                  </Button>
                </div>

                <div className="admin-kpi-grid" style={{ marginBottom: '1.5rem' }}>
                  <div className="admin-kpi-card admin-kpi-card--highlight">
                    <div className="admin-kpi-label">Clinic Locations</div>
                    <div className="admin-kpi-value">{clinics.length}</div>
                  </div>
                  <div className="admin-kpi-card">
                    <div className="admin-kpi-label">Verified Phones</div>
                    <div className="admin-kpi-value">
                      {verifiedClinicsCount}/{clinics.length}
                    </div>
                  </div>
                  <div className="admin-kpi-card">
                    <div className="admin-kpi-label">Active Services</div>
                    <div className="admin-kpi-value">{services.length}</div>
                  </div>
                  <div className="admin-kpi-card">
                    <div className="admin-kpi-label">New Enquiries</div>
                    <div className="admin-kpi-value">{newEnquiriesCount}</div>
                  </div>
                </div>

                <div className="admin-item-box">
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem' }}>
                    Clinic Readiness Checklist
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {clinics.map((c) => (
                      <div
                        key={c.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          backgroundColor: 'var(--color-white)',
                          padding: '0.75rem 1rem',
                          borderRadius: 'var(--radius-sm)'
                        }}
                      >
                        <div>
                          <strong>{c.name}</strong>
                          <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                            {c.address}
                          </div>
                        </div>
                        <span className={c.phoneVerified ? 'badge-lime' : 'badge-teal'}>
                          {c.phoneVerified ? 'Phone Verified' : 'Placeholder Pending'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. CLINICS MANAGER TAB */}
            {activeTab === 'clinics' && (
              <div className="admin-panel-card">
                <div className="admin-panel-header">
                  <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>Clinics Manager (3 Locations)</h2>
                    <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                      Update names, addresses, timings, Google Maps URLs, and toggle verified phone status.
                    </p>
                  </div>
                  <Button to="/clinics" variant="outline" size="sm">
                    Preview Clinics Page
                  </Button>
                </div>

                {clinics.map((clinic) => (
                  <div key={clinic.id} className="admin-item-box">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span className="badge-lime">{clinic.badge}</span>
                      <label className="admin-toggle-row">
                        <input
                          type="checkbox"
                          checked={Boolean(clinic.phoneVerified)}
                          onChange={(e) => {
                            updateClinic(clinic.id, { phoneVerified: e.target.checked });
                            notify(`${clinic.badge} phone verification updated.`);
                          }}
                        />
                        <span>Enable “Call Clinic” button (Verified Number)</span>
                      </label>
                    </div>

                    <div className="admin-form-grid">
                      <div className="form-field">
                        <label className="form-label">Clinic Name</label>
                        <input
                          type="text"
                          className="form-input"
                          value={clinic.name}
                          onChange={(e) => {
                            updateClinic(clinic.id, { name: e.target.value });
                            notify('Clinic details updated.');
                          }}
                        />
                      </div>

                      <div className="form-field">
                        <label className="form-label">Facilities Highlight</label>
                        <input
                          type="text"
                          className="form-input"
                          value={clinic.facilitiesHighlight}
                          onChange={(e) => {
                            updateClinic(clinic.id, { facilitiesHighlight: e.target.value });
                            notify('Clinic details updated.');
                          }}
                        />
                      </div>

                      <div className="form-field admin-form-full">
                        <label className="form-label">Complete Address</label>
                        <input
                          type="text"
                          className="form-input"
                          value={clinic.address}
                          onChange={(e) => {
                            updateClinic(clinic.id, { address: e.target.value });
                            notify('Clinic address updated.');
                          }}
                        />
                      </div>

                      <div className="form-field">
                        <label className="form-label">Contact Number</label>
                        <input
                          type="text"
                          className="form-input"
                          value={clinic.phone}
                          onChange={(e) => {
                            updateClinic(clinic.id, { phone: e.target.value });
                            notify('Clinic phone updated.');
                          }}
                        />
                      </div>

                      <div className="form-field">
                        <label className="form-label">Clinic Timings</label>
                        <input
                          type="text"
                          className="form-input"
                          value={clinic.timings}
                          onChange={(e) => {
                            updateClinic(clinic.id, { timings: e.target.value });
                            notify('Clinic timings updated.');
                          }}
                        />
                      </div>

                      <div className="form-field admin-form-full">
                        <label className="form-label">Google Maps URL (activates Get Directions)</label>
                        <input
                          type="url"
                          className="form-input"
                          placeholder="https://maps.google.com/?q=..."
                          value={clinic.mapsUrl}
                          onChange={(e) => {
                            updateClinic(clinic.id, { mapsUrl: e.target.value });
                            notify('Google Maps URL updated.');
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. SERVICES MANAGER TAB */}
            {activeTab === 'services' && (
              <>
                <div className="admin-panel-card">
                  <div className="admin-panel-header">
                    <div>
                      <h2 style={{ marginBottom: '0.25rem' }}>Add New Medical Service</h2>
                      <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                        Add an additional service card dynamically to the Expertise & Services page.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleAddService} className="admin-form-grid">
                    <div className="form-field">
                      <label className="form-label">Service Title *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newService.title}
                        onChange={(e) => setNewService((p) => ({ ...p, title: e.target.value }))}
                        placeholder="e.g. Sports Injury Rehabilitation"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label">Category</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newService.category}
                        onChange={(e) => setNewService((p) => ({ ...p, category: e.target.value }))}
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label">Icon</label>
                      <select
                        className="form-input"
                        value={newService.iconName}
                        onChange={(e) => setNewService((p) => ({ ...p, iconName: e.target.value }))}
                      >
                        {AVAILABLE_ICONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field" style={{ justifyContent: 'flex-end' }}>
                      <label className="admin-toggle-row" style={{ paddingBottom: '0.65rem' }}>
                        <input
                          type="checkbox"
                          checked={newService.featured}
                          onChange={(e) =>
                            setNewService((p) => ({ ...p, featured: e.target.checked }))
                          }
                        />
                        <span>Feature on Home Page</span>
                      </label>
                    </div>

                    <div className="form-field admin-form-full">
                      <label className="form-label">Short Description *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newService.shortDescription}
                        onChange={(e) =>
                          setNewService((p) => ({ ...p, shortDescription: e.target.value }))
                        }
                        placeholder="Concise summary shown on card..."
                        required
                      />
                    </div>

                    <div className="form-field admin-form-full">
                      <label className="form-label">Detailed Info (for Learn More)</label>
                      <textarea
                        rows={2}
                        className="form-textarea"
                        value={newService.detailedInfo}
                        onChange={(e) =>
                          setNewService((p) => ({ ...p, detailedInfo: e.target.value }))
                        }
                        placeholder="Detailed clinical description..."
                      />
                    </div>

                    <div className="admin-form-full">
                      <Button type="submit" variant="primary" size="sm">
                        <Plus size={16} />
                        Add Service
                      </Button>
                    </div>
                  </form>
                </div>

                <div className="admin-panel-card">
                  <div className="admin-panel-header">
                    <h2 style={{ marginBottom: 0 }}>Existing Services ({services.length})</h2>
                    <Button to="/services" variant="outline" size="sm">
                      Preview Services Page
                    </Button>
                  </div>

                  {services.map((srv) => (
                    <div key={srv.id} className="admin-item-box">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span className="badge-teal">{srv.category}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <label className="admin-toggle-row">
                            <input
                              type="checkbox"
                              checked={Boolean(srv.featured)}
                              onChange={(e) => {
                                updateService(srv.id, { featured: e.target.checked });
                                notify('Service featured flag updated.');
                              }}
                            />
                            <span>Featured</span>
                          </label>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              deleteService(srv.id);
                              notify(`Removed "${srv.title}".`);
                            }}
                          >
                            <Trash2 size={14} />
                            Remove
                          </Button>
                        </div>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-field">
                          <label className="form-label">Service Title</label>
                          <input
                            type="text"
                            className="form-input"
                            value={srv.title}
                            onChange={(e) => {
                              updateService(srv.id, { title: e.target.value });
                              notify('Service updated.');
                            }}
                          />
                        </div>

                        <div className="form-field">
                          <label className="form-label">Category</label>
                          <input
                            type="text"
                            className="form-input"
                            value={srv.category}
                            onChange={(e) => {
                              updateService(srv.id, { category: e.target.value });
                              notify('Service category updated.');
                            }}
                          />
                        </div>

                        <div className="form-field admin-form-full">
                          <label className="form-label">Short Description</label>
                          <input
                            type="text"
                            className="form-input"
                            value={srv.shortDescription}
                            onChange={(e) => {
                              updateService(srv.id, { shortDescription: e.target.value });
                              notify('Service description updated.');
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* 4. DOCTOR & ABOUT TAB */}
            {activeTab === 'doctor-about' && (
              <div className="admin-panel-card">
                <div className="admin-panel-header">
                  <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>Doctor, About & Contact Details</h2>
                    <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                      Edit public informational copy for Dr. Ajay Rathod, About Us, and General Contact.
                    </p>
                  </div>
                </div>

                <div className="admin-item-box">
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Doctor Profile Copy</h3>
                  <div className="admin-form-grid">
                    <div className="form-field">
                      <label className="form-label">Doctor Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={doctor.name}
                        onChange={(e) => {
                          updateDoctor({ name: e.target.value });
                          notify('Doctor name updated.');
                        }}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Qualifications</label>
                      <input
                        type="text"
                        className="form-input"
                        value={doctor.qualifications}
                        onChange={(e) => {
                          updateDoctor({ qualifications: e.target.value });
                          notify('Qualifications updated.');
                        }}
                      />
                    </div>
                    <div className="form-field admin-form-full">
                      <label className="form-label">Short Bio (Home Preview)</label>
                      <textarea
                        rows={3}
                        className="form-textarea"
                        value={doctor.shortBio}
                        onChange={(e) => {
                          updateDoctor({ shortBio: e.target.value });
                          notify('Doctor short bio updated.');
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="admin-item-box">
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>About Us & Mediclaim</h3>
                  <div className="admin-form-grid">
                    <div className="form-field admin-form-full">
                      <label className="form-label">Our Mission</label>
                      <textarea
                        rows={2}
                        className="form-textarea"
                        value={website.about.mission.description}
                        onChange={(e) => {
                          updateAbout({
                            mission: { ...website.about.mission, description: e.target.value }
                          });
                          notify('Mission text updated.');
                        }}
                      />
                    </div>

                    <div className="form-field admin-form-full">
                      <label className="form-label">Mediclaim & Cashless Notice</label>
                      <textarea
                        rows={2}
                        className="form-textarea"
                        value={website.about.mediclaimNote.description}
                        onChange={(e) => {
                          updateAbout({
                            mediclaimNote: {
                              ...website.about.mediclaimNote,
                              description: e.target.value
                            }
                          });
                          notify('Mediclaim notice updated.');
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="admin-item-box">
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>General Contact Information</h3>
                  <div className="admin-form-grid">
                    <div className="form-field">
                      <label className="form-label">General Phone Placeholder / Number</label>
                      <input
                        type="text"
                        className="form-input"
                        value={website.contactInfo.generalPhone}
                        onChange={(e) => {
                          updateContactInfo({ generalPhone: e.target.value });
                          notify('General phone updated.');
                        }}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Clinic Email Address</label>
                      <input
                        type="text"
                        className="form-input"
                        value={website.contactInfo.email}
                        onChange={(e) => {
                          updateContactInfo({ email: e.target.value });
                          notify('Clinic email updated.');
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. ENQUIRIES INBOX TAB */}
            {activeTab === 'enquiries' && (
              <div className="admin-panel-card">
                <div className="admin-panel-header">
                  <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>
                      Local Enquiries Inbox ({enquiries.length})
                    </h2>
                    <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                      Enquiries validated on the Contact Us page are stored in your browser for review.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    {['All', 'New', 'Reviewed'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setEnquiryFilter(f)}
                        className={`services-filter-btn ${
                          enquiryFilter === f ? 'services-filter-btn--active' : ''
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                    {enquiries.length > 0 && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          clearEnquiries();
                          notify('All local enquiries cleared.');
                        }}
                      >
                        Clear All
                      </Button>
                    )}
                  </div>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '2.5rem 1rem',
                      backgroundColor: 'var(--color-grey)',
                      borderRadius: 'var(--radius-md)'
                    }}
                  >
                    <AlertCircle size={28} style={{ color: 'var(--color-teal)', marginInline: 'auto', marginBottom: '0.5rem' }} />
                    <p style={{ marginBottom: '0.9rem', color: 'var(--color-text-muted)' }}>
                      No enquiries matching “{enquiryFilter}” yet. Submit an enquiry on the Contact Us page to test it here.
                    </p>
                    <Button to="/contact" variant="primary" size="sm">
                      Go to Contact Form
                    </Button>
                  </div>
                ) : (
                  filteredEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className={`admin-enquiry-card ${
                        item.status === 'Reviewed' ? 'admin-enquiry-card--reviewed' : ''
                      }`}
                    >
                      <div className="admin-enquiry-top">
                        <div>
                          <span className={item.status === 'New' ? 'badge-lime' : 'badge-teal'}>
                            {item.status}
                          </span>
                          <h3 style={{ marginTop: '0.5rem', marginBottom: '0.2rem', fontSize: '1.1rem' }}>
                            {item.subject}
                          </h3>
                          <div style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                            <strong>{item.fullName}</strong> • {item.mobile} • {item.email}
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              toggleEnquiryStatus(item.id);
                              notify('Enquiry status updated.');
                            }}
                          >
                            Mark as {item.status === 'New' ? 'Reviewed' : 'New'}
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              deleteEnquiry(item.id);
                              notify('Enquiry deleted.');
                            }}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                      <p style={{ marginBottom: '0.35rem', fontSize: '0.95rem' }}>{item.message}</p>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        Logged locally: {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 6. BACKUP & RESET TAB */}
            {activeTab === 'backup' && (
              <div className="admin-panel-card">
                <div className="admin-panel-header">
                  <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>Export Configuration & Reset</h2>
                    <p style={{ marginBottom: 0, color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>
                      Download your updated clinic data as JSON or restore the original defaults.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Button variant="primary" onClick={handleExportJson}>
                    <Download size={17} />
                    Download Site Data (.json)
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      resetAllData();
                      notify('All website data restored to defaults.');
                    }}
                  >
                    <RotateCcw size={17} />
                    Reset to Default Data
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
