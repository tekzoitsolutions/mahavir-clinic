import { createContext, useContext, useEffect, useState } from 'react';
import { websiteData as defaultWebsiteData } from '../data/websiteData';
import { doctorData as defaultDoctorData } from '../data/doctorData';
import { servicesData as defaultServicesData } from '../data/servicesData';
import { clinicsData as defaultClinicsData } from '../data/clinicsData';

const STORAGE_KEY = 'mahavir_clinic_cms_v1';

const SiteDataContext = createContext(null);

function buildDefaultState() {
  return {
    website: defaultWebsiteData,
    doctor: defaultDoctorData,
    services: defaultServicesData,
    clinics: defaultClinicsData,
    enquiries: []
  };
}

function loadInitialState() {
  const defaults = buildDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);

    // Re-attach local bundled image assets if missing from serialized state
    const mergedClinics = (parsed.clinics || defaults.clinics).map((clinic, idx) => ({
      ...defaults.clinics[idx],
      ...clinic,
      photo: clinic.photo || defaults.clinics[idx]?.photo
    }));

    return {
      website: {
        ...defaults.website,
        ...(parsed.website || {}),
        welcome: {
          ...defaults.website.welcome,
          ...(parsed.website?.welcome || {}),
          image: defaults.website.welcome.image
        },
        about: {
          ...defaults.website.about,
          ...(parsed.website?.about || {})
        },
        contactInfo: {
          ...defaults.website.contactInfo,
          ...(parsed.website?.contactInfo || {})
        }
      },
      doctor: {
        ...defaults.doctor,
        ...(parsed.doctor || {}),
        photo: defaults.doctor.photo
      },
      services: Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : defaults.services,
      clinics: mergedClinics,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : []
    };
  } catch {
    return defaults;
  }
}

export function SiteDataProvider({ children }) {
  const [siteState, setSiteState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteState));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [siteState]);

  const updateClinic = (clinicId, updates) => {
    setSiteState((prev) => ({
      ...prev,
      clinics: prev.clinics.map((c) => (c.id === clinicId ? { ...c, ...updates } : c))
    }));
  };

  const updateService = (serviceId, updates) => {
    setSiteState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === serviceId ? { ...s, ...updates } : s))
    }));
  };

  const addService = (newService) => {
    setSiteState((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: `service-${Date.now()}`,
          iconName: 'Stethoscope',
          featured: false,
          isQuickHighlight: false,
          ...newService
        }
      ]
    }));
  };

  const deleteService = (serviceId) => {
    setSiteState((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== serviceId)
    }));
  };

  const updateDoctor = (updates) => {
    setSiteState((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, ...updates }
    }));
  };

  const updateAbout = (updates) => {
    setSiteState((prev) => ({
      ...prev,
      website: {
        ...prev.website,
        about: { ...prev.website.about, ...updates }
      }
    }));
  };

  const updateContactInfo = (updates) => {
    setSiteState((prev) => ({
      ...prev,
      website: {
        ...prev.website,
        contactInfo: { ...prev.website.contactInfo, ...updates }
      }
    }));
  };

  const addEnquiry = (enquiry) => {
    const entry = {
      id: `enq-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString(),
      ...enquiry
    };
    setSiteState((prev) => ({
      ...prev,
      enquiries: [entry, ...prev.enquiries]
    }));
    return entry;
  };

  const toggleEnquiryStatus = (id) => {
    setSiteState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'New' ? 'Reviewed' : 'New' }
          : item
      )
    }));
  };

  const deleteEnquiry = (id) => {
    setSiteState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((item) => item.id !== id)
    }));
  };

  const clearEnquiries = () => {
    setSiteState((prev) => ({ ...prev, enquiries: [] }));
  };

  const resetAllData = () => {
    const defaults = buildDefaultState();
    setSiteState(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        ...siteState,
        updateClinic,
        updateService,
        addService,
        deleteService,
        updateDoctor,
        updateAbout,
        updateContactInfo,
        addEnquiry,
        toggleEnquiryStatus,
        deleteEnquiry,
        clearEnquiries,
        resetAllData
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
