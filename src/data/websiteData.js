import orthopaedicCareImg from '../assets/images/orthopaedic-care.jpg';

export const websiteData = {
  brand: {
    name: 'MAHAVIR CLINIC',
    hindiName: 'महावीर क्लिनिक',
    doctorTagline: 'Dr. Ajay Rathod',
    sinceText: 'Serving Patients Since 1999',
    copyright: '© 2026 Mahavir Clinic – Dr. Ajay Rathod. All rights reserved.'
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Doctor', path: '/doctor' },
    { label: 'Expertise & Services', path: '/services' },
    { label: 'Our Clinics', path: '/clinics' },
    { label: 'Contact Us', path: '/contact' }
  ],
  hero: {
    heading: 'Expert Orthopaedic Care for a Better Tomorrow',
    subheading:
      'Advanced Orthopaedic Treatment, Joint Replacement and Spine Care with Experienced Medical Expertise.',
    highlights: [
      'Orthopaedic Consultation',
      'Knee & Hip Joint Care',
      'Spine & Rehabilitation Support'
    ],
    primaryCta: { label: 'Contact Us', path: '/contact' },
    secondaryCta: { label: 'Explore Our Services', path: '/services' }
  },
  welcome: {
    eyebrow: 'Welcome to Mahavir Clinic',
    heading: 'Patient-Focused Orthopaedic Care Built on Experience Since 1999',
    description:
      'At Mahavir Clinic, led by Dr. Ajay Rathod (MS, MCh Orthopaedics), every patient receives attentive medical evaluation, clear clinical communication, and structured care across orthopaedic consultation, joint surgery, spine treatment, diagnostics, and physiotherapy.',
    highlights: [
      'Thorough clinical evaluation before recommending surgical or conservative pathways',
      'Integrated support spanning diagnostics, EMG / NCV testing, day care, and physiotherapy',
      'Accessible orthopaedic guidance across three dedicated clinic locations'
    ],
    image: orthopaedicCareImg,
    imageAlt: 'Orthopaedic consultation and joint model evaluation at Mahavir Clinic',
    ctaLabel: 'Learn More',
    ctaPath: '/about'
  },
  finalCta: {
    heading: 'Your Health and Mobility Matter to Us',
    description:
      'Experience dedicated orthopaedic care and professional medical guidance at Mahavir Clinic.',
    buttonLabel: 'Contact Us',
    buttonPath: '/contact'
  },
  about: {
    introHeading: 'Dedicated to Bone, Joint & Spine Health',
    introParagraphs: [
      'Mahavir Clinic provides focused orthopaedic healthcare under the medical leadership of Dr. Ajay Rathod (MS, MCh Orthopaedics), drawing on clinical orthopaedic practice since 1999.',
      'Our clinic is structured around clarity, comfort, and continuity of care—helping patients understand their condition and navigate both conservative management and advanced surgical care with confidence.'
    ],
    history: {
      title: 'Clinic Background & Heritage',
      description:
        'Rooted in orthopaedic practice since 1999, Mahavir Clinic has grown to serve communities across three clinic locations while keeping personalized doctor-patient communication at the core of every consultation.'
    },
    mission: {
      title: 'Our Mission',
      description:
        'To deliver ethical, evidence-based orthopaedic diagnosis, surgical expertise, and rehabilitative guidance that helps patients regain pain-free mobility and everyday independence.'
    },
    vision: {
      title: 'Our Vision',
      description:
        'To be a trusted neighbourhood and regional centre for comprehensive orthopaedic, joint, and spine care across all Mahavir Clinic locations.'
    },
    patientApproach: [
      {
        title: 'Individualized Evaluation',
        description:
          'Detailed clinical history review and physical examination prior to recommending imaging, therapy, or surgery.'
      },
      {
        title: 'Clear Medical Guidance',
        description:
          'Plain-language explanations of diagnosis, recovery expectations, and non-surgical vs. surgical options.'
      },
      {
        title: 'Continuity of Rehabilitation',
        description:
          'Coordinated physiotherapy and follow-up support to encourage safe, steady functional recovery.'
      }
    ],
    facilities: [
      {
        title: 'Orthopaedic Consultation Suites',
        description:
          'Calm, accessible consultation spaces equipped for clinical examination and radiological review.'
      },
      {
        title: 'Physiotherapy & Mobility Unit',
        description:
          'Structured rehabilitation support for joint stiffness, post-operative recovery, and spine strengthening.'
      },
      {
        title: 'EMG / NCV & Diagnostic Support',
        description:
          'Targeted nerve conduction and orthopaedic diagnostic facilities for accurate clinical assessment.'
      },
      {
        title: 'Day Care & Specialist Support',
        description:
          'Organized day-care facility and access to specialty doctors on call when multidisciplinary input is required.'
      }
    ],
    infrastructureNote:
      'Mahavir Clinic integrates modern clinical workflows, diagnostic evaluation tools, and dedicated day-care infrastructure to support safe orthopaedic assessment and recovery.',
    mediclaimNote: {
      title: 'Mediclaim & Cashless Facilities',
      description:
        'Mediclaim and cashless hospitalization assistance may be available for eligible surgical procedures, subject to clinic confirmation and respective insurance policy terms. Please contact the clinic desk for guidance prior to planned procedures.'
    }
  },
  contactInfo: {
    intro:
      'Have a question regarding orthopaedic consultations, clinic locations, timings, or Mediclaim confirmation? Reach out to Mahavir Clinic using the details below or send an enquiry.',
    generalPhone: 'Verified Contact Number — [To Be Updated]',
    generalPhoneVerified: false,
    email: 'contact@mahavirclinic-placeholder.example (To Be Updated)',
    workingNote: 'Please verify location-specific clinic timings directly with the clinic desk.'
  },
  socialLinks: [
    { name: 'Facebook', url: '#', isPlaceholder: true },
    { name: 'Instagram', url: '#', isPlaceholder: true },
    { name: 'LinkedIn', url: '#', isPlaceholder: true }
  ],
  faqs: [
    {
      question: 'What documents should I bring for an orthopaedic consultation?',
      answer:
        'Please carry any recent X-rays, MRI or CT scan reports, blood test results, and a list of current medications so Dr. Ajay Rathod can review your complete medical context.'
    },
    {
      question: 'Are Mediclaim and cashless facilities supported?',
      answer:
        'Mediclaim and cashless facilities are subject to clinic confirmation and individual policy eligibility. Please contact the clinic team directly for current panel and documentation details.'
    },
    {
      question: 'Do all three Mahavir Clinic locations offer orthopaedic consultation?',
      answer:
        'Mahavir Clinic operates across three locations. Exact consultation timings and available services per centre will be confirmed once clinic timings are finalized—please contact us for details.'
    },
    {
      question: 'Is physiotherapy available alongside surgical or non-surgical care?',
      answer:
        'Yes, Physiotherapy is one of Mahavir Clinic’s core services to assist both conservative recovery and post-surgical rehabilitation.'
    }
  ]
};
