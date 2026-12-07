import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from './Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/contact.css';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  subject: '',
  message: ''
};

export default function ContactForm() {
  const { addEnquiry } = useSiteData();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedSubmission, setValidatedSubmission] = useState(null);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = values.mobile.replace(/[\s\-+()]/g, '');
    if (!digitsOnly) {
      nextErrors.mobile = 'Please enter a mobile number.';
    } else if (!/^\d{10,15}$/.test(digitsOnly)) {
      nextErrors.mobile = 'Please enter a valid 10 to 15 digit mobile number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter an enquiry subject.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter your enquiry message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedSubmission(null);
      return;
    }

    const cleaned = {
      fullName: formData.fullName.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim()
    };

    addEnquiry(cleaned);
    setErrors({});
    setValidatedSubmission({
      name: cleaned.fullName,
      subject: cleaned.subject
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="contact-form-card">
      <span className="badge-teal" style={{ marginBottom: '0.75rem' }}>
        General Enquiry Form
      </span>
      <h2 style={{ fontSize: '1.65rem', marginBottom: '0.45rem' }}>Send an Enquiry</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
        Use this form to prepare a clinic enquiry regarding services, clinic timings, or
        location details.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="fullName" className="form-label">
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
              required
            />
            {errors.fullName && (
              <span className="form-error" role="alert">
                {errors.fullName}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="mobile" className="form-label">
              Mobile Number *
            </label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              className={`form-input ${errors.mobile ? 'form-input--error' : ''}`}
              required
            />
            {errors.mobile && (
              <span className="form-error" role="alert">
                {errors.mobile}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              required
            />
            {errors.email && (
              <span className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="subject" className="form-label">
              Subject *
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Clinic Timings / Service Information"
              className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
              required
            />
            {errors.subject && (
              <span className="form-error" role="alert">
                {errors.subject}
              </span>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="message" className="form-label">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your question or enquiry details here..."
              className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
              required
            />
            {errors.message && (
              <span className="form-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>
        </div>

        <div style={{ marginTop: '1.35rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Button type="submit" variant="primary">
            <Send size={16} />
            Submit Enquiry
          </Button>
          <span style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <AlertCircle size={15} />
            Frontend validation & local browser storage only
          </span>
        </div>
      </form>

      {validatedSubmission && (
        <div className="form-success-banner" role="status">
          <CheckCircle2 size={22} />
          <div>
            <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-teal)' }}>
              Enquiry Validated ({validatedSubmission.subject})
            </strong>
            <p style={{ marginBottom: 0, fontSize: '0.92rem' }}>
              Thank you, <strong>{validatedSubmission.name}</strong>. Your enquiry details have
              been validated and logged locally in the browser’s Admin Panel inbox. Because this
              website is frontend-only with no backend or email server connected, no automated
              message was transmitted externally.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
