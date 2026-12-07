import doctorPortrait from '../assets/images/doctor-placeholder.jpg';

export const doctorData = {
  name: 'Dr. Ajay Rathod',
  qualifications: 'MS, MCh (Orthopaedics)',
  experienceBadge: 'Orthopaedic Practice Since 1999',
  experienceSummary:
    'Dedicated to orthopaedic consultation, joint replacement surgery, and spine care with clinical practice since 1999.',
  photo: doctorPortrait,
  photoAlt: 'Dr. Ajay Rathod – Orthopaedic Surgeon (Replaceable Portrait Placeholder)',
  isPlaceholderPhoto: true,
  shortBio:
    'Dr. Ajay Rathod holds MS and MCh (Orthopaedics) qualifications and has been serving patients in orthopaedic care since 1999, focusing on joint mobility, spine health, and evidence-based surgical and non-surgical management.',
  fullIntroduction: [
    'Dr. Ajay Rathod is a qualified orthopaedic specialist holding MS and MCh (Orthopaedics) degrees, with dedicated orthopaedic clinical practice since 1999.',
    'At Mahavir Clinic, Dr. Ajay Rathod focuses on thorough clinical evaluation, transparent patient communication, and individualized orthopaedic treatment plans tailored to each patient’s mobility and recovery goals.',
    'From conservative orthopaedic management and guided rehabilitation to knee joint surgery, hip joint surgery, and major spine surgeries, care is structured around patient safety and long-term functional recovery.'
  ],
  specializations: [
    {
      id: 'ortho-consultation',
      title: 'Orthopaedic Consultation',
      description:
        'Comprehensive clinical assessment for bone, joint, muscle, ligament, and spine conditions with clear treatment guidance.'
    },
    {
      id: 'knee-surgery',
      title: 'Knee Joint Surgery',
      description:
        'Surgical evaluation and management for degenerative knee conditions, severe arthritis, and structural joint impairment.'
    },
    {
      id: 'hip-surgery',
      title: 'Hip Joint Surgery',
      description:
        'Specialized surgical care aimed at relieving hip pain, restoring joint stability, and improving everyday mobility.'
    },
    {
      id: 'spine-surgeries',
      title: 'Major Spine Surgeries',
      description:
        'Focused evaluation and surgical management for complex spinal disorders, nerve compression, and spinal instability.'
    }
  ],
  consultationInfo: [
    {
      label: 'Practice Continuity',
      value: 'Orthopaedic Practice Since 1999'
    },
    {
      label: 'Clinic Coverage',
      value: 'Consultations across Three Mahavir Clinic Locations'
    },
    {
      label: 'Consultation Timings',
      value: 'Location-specific timings to be updated — please contact the clinic directly'
    },
    {
      label: 'Patient Guidance',
      value: 'Patients are advised to carry prior X-rays, MRI/CT scans, and medication records'
    }
  ]
};
