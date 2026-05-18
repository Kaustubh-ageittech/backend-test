import "./CandidateForm.css";
import { useState } from "react";
import { validateForm } from "../../utils/validation";

export default function CandidateForm({ onStart }) {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleClear = () => {
    setForm({
      name: "",
      dob: "",
      email: "",
      contact: "",
    });
    setErrors({});
  };

  const handleSubmit = () => {
    const { isValid, errors: validationErrors } = validateForm(form);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    onStart(form);
  };

  return (
    <div className="registration-container">
      <div className="brand-header">
        <div className="brand-icon">💻</div>
        <h1 className="brand-title">Ageit Endorse Technology</h1>
        <p className="brand-subtitle">Secure Candidate Assessment Portal</p>
      </div>

      <div className="form-card animate-fade-in">
        <h2 className="form-title">Candidate Registration</h2>
        <p className="form-subtitle">Please fill in your details to begin the backend evaluation test.</p>
        
        <form
          className="registration-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name <span className="required-star">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. John Doe"
              value={form.name}
              onChange={handleChange}
              aria-label="Full name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="form-input"
            />
            {errors.name && (
              <span className="error-message" id="name-error">
                ⚠️ {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="dob" className="form-label">
              Date of Birth <span className="required-star">*</span>
            </label>
            <input
              id="dob"
              name="dob"
              type="date"
              value={form.dob}
              onChange={handleChange}
              aria-label="Date of birth"
              aria-invalid={!!errors.dob}
              aria-describedby={errors.dob ? "dob-error" : undefined}
              className="form-input"
            />
            {errors.dob && (
              <span className="error-message" id="dob-error">
                ⚠️ {errors.dob}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              aria-label="Email address"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="form-input"
            />
            {errors.email && (
              <span className="error-message" id="email-error">
                ⚠️ {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contact" className="form-label">
              Contact Number <span className="optional-tag">(Optional)</span>
            </label>
            <input
              id="contact"
              name="contact"
              type="tel"
              placeholder="10-digit phone number"
              value={form.contact}
              onChange={handleChange}
              aria-label="Contact number"
              aria-invalid={!!errors.contact}
              aria-describedby={errors.contact ? "contact-error" : undefined}
              className="form-input"
            />
            {errors.contact && (
              <span className="error-message" id="contact-error">
                ⚠️ {errors.contact}
              </span>
            )}
          </div>
        </form>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClear}
            aria-label="Clear form fields"
          >
            Reset Form
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
            aria-label="Submit registration and start assessment"
          >
            Proceed to Test
          </button>
        </div>
      </div>
    </div>
  );
}
