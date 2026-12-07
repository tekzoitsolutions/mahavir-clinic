import clinicOneImg from '../assets/images/clinic-1.jpg';
import clinicTwoImg from '../assets/images/clinic-2.jpg';
import clinicThreeImg from '../assets/images/clinic-3.jpg';

/**
 * Clinic Locations Data
 * ---------------------
 * IMPORTANT: Replace placeholder names, addresses, timings, phone numbers,
 * and Google Maps links with verified clinic details before going live.
 * Set `phoneVerified: true` once a verified contact number is added to
 * enable the "Call Clinic" button on the site.
 */
export const clinicsData = [
  {
    id: 'clinic-1',
    badge: 'Location 01',
    name: 'Mahavir Clinic – Location 1 (Name To Be Updated)',
    shortLabel: 'Clinic Location 1',
    photo: clinicOneImg,
    photoAlt: 'Mahavir Clinic Location 1 interior reception placeholder',
    address: 'Complete Street Address, Landmark, City, PIN Code — [To Be Updated]',
    phone: 'Verified Contact Number — [To Be Updated]',
    phoneVerified: false,
    timings: 'Clinic Consultation Timings — [To Be Updated]',
    mapsUrl: '',
    mapPlaceholderLabel: 'Google Maps Embed Ready – Location 1 Coordinates Pending',
    facilitiesHighlight: 'Orthopaedic Consultation & Patient Reception'
  },
  {
    id: 'clinic-2',
    badge: 'Location 02',
    name: 'Mahavir Clinic – Location 2 (Name To Be Updated)',
    shortLabel: 'Clinic Location 2',
    photo: clinicTwoImg,
    photoAlt: 'Mahavir Clinic Location 2 exterior lobby placeholder',
    address: 'Complete Street Address, Landmark, City, PIN Code — [To Be Updated]',
    phone: 'Verified Contact Number — [To Be Updated]',
    phoneVerified: false,
    timings: 'Clinic Consultation Timings — [To Be Updated]',
    mapsUrl: '',
    mapPlaceholderLabel: 'Google Maps Embed Ready – Location 2 Coordinates Pending',
    facilitiesHighlight: 'Joint & Spine Evaluation Wing'
  },
  {
    id: 'clinic-3',
    badge: 'Location 03',
    name: 'Mahavir Clinic – Location 3 (Name To Be Updated)',
    shortLabel: 'Clinic Location 3',
    photo: clinicThreeImg,
    photoAlt: 'Mahavir Clinic Location 3 physiotherapy and rehab room placeholder',
    address: 'Complete Street Address, Landmark, City, PIN Code — [To Be Updated]',
    phone: 'Verified Contact Number — [To Be Updated]',
    phoneVerified: false,
    timings: 'Clinic Consultation Timings — [To Be Updated]',
    mapsUrl: '',
    mapPlaceholderLabel: 'Google Maps Embed Ready – Location 3 Coordinates Pending',
    facilitiesHighlight: 'Orthopaedic Care & Physiotherapy Support'
  }
];
