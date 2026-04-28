import React, { useState } from 'react';
import './FormComponent.css';

// ─── Initial state ─────────────────────────────────────────────────────────────
const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  age: '',
  gender: '',
  department: '',
  message: '',
  subscribe: false,
};

const INITIAL_ERRORS = {
  fullName: '',
  email: '',
  phone: '',
  age: '',
  gender: '',
  department: '',
  message: '',
};

// ─── Validators ────────────────────────────────────────────────────────────────
function validate(form) {
  const errs = { ...INITIAL_ERRORS };
  let valid = true;

  if (!form.fullName.trim()) {
    errs.fullName = 'Full name is required.';
    valid = false;
  } else if (form.fullName.trim().length < 3) {
    errs.fullName = 'Name must be at least 3 characters.';
    valid = false;
  }

  if (!form.email.trim()) {
    errs.email = 'Email address is required.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errs.email = 'Please enter a valid email address.';
    valid = false;
  }

  if (!form.phone.trim()) {
    errs.phone = 'Phone number is required.';
    valid = false;
  } else if (!/^[0-9]{10}$/.test(form.phone.replace(/\D/g, ''))) {
    errs.phone = 'Enter a valid 10-digit phone number.';
    valid = false;
  }

  if (!form.age.trim()) {
    errs.age = 'Age is required.';
    valid = false;
  } else if (isNaN(form.age) || +form.age < 1 || +form.age > 120) {
    errs.age = 'Enter a valid age between 1 and 120.';
    valid = false;
  }

  if (!form.gender) {
    errs.gender = 'Please select your gender.';
    valid = false;
  }

  if (!form.department) {
    errs.department = 'Please select your department.';
    valid = false;
  }

  if (!form.message.trim()) {
    errs.message = 'Message cannot be empty.';
    valid = false;
  } else if (form.message.trim().length < 10) {
    errs.message = 'Message must be at least 10 characters.';
    valid = false;
  }

  return { errs, valid };
}

// ─── Component ─────────────────────────────────────────────────────────────────
export default function FormComponent() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    // Live re-validate touched fields
    if (touched[name]) {
      const { errs } = validate({ ...form, [name]: type === 'checkbox' ? checked : value });
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const { errs } = validate(form);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mark all touched
    const allTouched = Object.keys(INITIAL_ERRORS).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const { errs, valid } = validate(form);
    setErrors(errs);
    if (!valid) return;

    // Simulate async submission
    setSubmitting(true);
    setTimeout(() => {
      setSubmittedData({ ...form });
      setSubmitted(true);
      setSubmitting(false);
    }, 1200);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
    setTouched({});
    setSubmitted(false);
    setSubmittedData(null);
    setSubmitting(false);
  };

  // ── Field helper ────────────────────────────────────────────────────────────
  const fieldClass = (name) => {
    if (!touched[name]) return 'field-group';
    return errors[name] ? 'field-group field-error' : 'field-group field-valid';
  };

  // ── Result card ──────────────────────────────────────────────────────────────
  if (submitted && submittedData) {
    return (
      <div className="result-card">
        <div className="result-header">
          <div className="result-icon">✓</div>
          <h2 className="result-title">Submission Successful!</h2>
          <p className="result-sub">Here's a summary of the data you submitted.</p>
        </div>

        <div className="result-avatar">
          {submittedData.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="result-grid">
          {[
            { label: 'Full Name', value: submittedData.fullName, icon: '👤' },
            { label: 'Email Address', value: submittedData.email, icon: '✉️' },
            { label: 'Phone Number', value: submittedData.phone, icon: '📞' },
            { label: 'Age', value: `${submittedData.age} years`, icon: '🎂' },
            { label: 'Gender', value: submittedData.gender, icon: '⚧' },
            { label: 'Department', value: submittedData.department, icon: '🏛️' },
          ].map(({ label, value, icon }) => (
            <div className="result-item" key={label}>
              <span className="result-item-icon">{icon}</span>
              <div>
                <p className="result-item-label">{label}</p>
                <p className="result-item-value">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="result-message-block">
          <p className="result-item-label">💬 Message</p>
          <p className="result-message-text">{submittedData.message}</p>
        </div>

        {submittedData.subscribe && (
          <div className="result-badge-row">
            <span className="result-sub-badge">📧 Subscribed to Newsletter</span>
          </div>
        )}

        <button className="btn-reset" onClick={handleReset}>
          ← Submit Another Response
        </button>
      </div>
    );
  }

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-card-header">
        <div className="form-step-indicator">
          <span className="step active" />
          <span className="step-line" />
          <span className="step" />
          <span className="step-line" />
          <span className="step" />
        </div>
        <h2 className="form-card-title">User Registration</h2>
        <p className="form-card-sub">Fill in your details below. All fields marked with * are required.</p>
      </div>

      <div className="form-section-label">Personal Information</div>

      {/* Full Name */}
      <div className={fieldClass('fullName')}>
        <label htmlFor="fullName">Full Name *</label>
        <div className="input-wrap">
          <span className="input-icon">👤</span>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Anisha Sharma"
            value={form.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
          />
          {touched.fullName && !errors.fullName && <span className="valid-tick">✓</span>}
        </div>
        {touched.fullName && errors.fullName && <p className="error-msg">{errors.fullName}</p>}
      </div>

      {/* Email */}
      <div className={fieldClass('email')}>
        <label htmlFor="email">Email Address *</label>
        <div className="input-wrap">
          <span className="input-icon">✉️</span>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
          />
          {touched.email && !errors.email && <span className="valid-tick">✓</span>}
        </div>
        {touched.email && errors.email && <p className="error-msg">{errors.email}</p>}
      </div>

      {/* Phone & Age row */}
      <div className="row-two">
        <div className={fieldClass('phone')}>
          <label htmlFor="phone">Phone Number *</label>
          <div className="input-wrap">
            <span className="input-icon">📞</span>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="10-digit number"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="tel"
            />
            {touched.phone && !errors.phone && <span className="valid-tick">✓</span>}
          </div>
          {touched.phone && errors.phone && <p className="error-msg">{errors.phone}</p>}
        </div>

        <div className={fieldClass('age')}>
          <label htmlFor="age">Age *</label>
          <div className="input-wrap">
            <span className="input-icon">🎂</span>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="e.g. 20"
              min="1"
              max="120"
              value={form.age}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.age && !errors.age && <span className="valid-tick">✓</span>}
          </div>
          {touched.age && errors.age && <p className="error-msg">{errors.age}</p>}
        </div>
      </div>

      <div className="form-section-label">Academic Details</div>

      {/* Gender */}
      <div className={fieldClass('gender')}>
        <label htmlFor="gender">Gender *</label>
        <div className="input-wrap select-wrap">
          <span className="input-icon">⚧</span>
          <select
            id="gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select gender...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          {touched.gender && !errors.gender && <span className="valid-tick">✓</span>}
        </div>
        {touched.gender && errors.gender && <p className="error-msg">{errors.gender}</p>}
      </div>

      {/* Department */}
      <div className={fieldClass('department')}>
        <label htmlFor="department">Department *</label>
        <div className="input-wrap select-wrap">
          <span className="input-icon">🏛️</span>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select department...</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics & Communication">Electronics & Communication</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
            <option value="Data Science">Data Science</option>
          </select>
          {touched.department && !errors.department && <span className="valid-tick">✓</span>}
        </div>
        {touched.department && errors.department && <p className="error-msg">{errors.department}</p>}
      </div>

      <div className="form-section-label">Additional Information</div>

      {/* Message */}
      <div className={fieldClass('message')}>
        <label htmlFor="message">Message *</label>
        <div className="input-wrap textarea-wrap">
          <textarea
            id="message"
            name="message"
            placeholder="Share something about yourself or your goals..."
            rows={4}
            value={form.message}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        <div className="char-row">
          {touched.message && errors.message && <p className="error-msg">{errors.message}</p>}
          <span className="char-count" style={{ marginLeft: 'auto' }}>
            {form.message.length} chars
          </span>
        </div>
      </div>

      {/* Subscribe checkbox */}
      <label className="checkbox-label">
        <input
          type="checkbox"
          name="subscribe"
          checked={form.subscribe}
          onChange={handleChange}
        />
        <span className="checkbox-custom" />
        <span className="checkbox-text">Subscribe to newsletter and updates</span>
      </label>

      {/* Submit */}
      <button type="submit" className={`btn-submit ${submitting ? 'loading' : ''}`} disabled={submitting}>
        {submitting ? (
          <>
            <span className="spinner" /> Processing...
          </>
        ) : (
          'Submit Registration →'
        )}
      </button>

      <p className="form-note">Your data is processed locally and never sent to a server.</p>
    </form>
  );
}
