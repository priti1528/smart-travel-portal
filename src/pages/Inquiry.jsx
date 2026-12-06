import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { destinations, packages } from "../data/index.js";
import { validateInquiry, getToday } from "../utils/validateInquiry.js";

const emptyForm = {
  name: "",
  email: "",
  destination: "",
  travelDate: "",
  travelers: "1",
  message: "",
};

const fieldNames = Object.keys(emptyForm);

function Field({ label, error, children }) {
  return (
    <div className={error ? "form-group has-error" : "form-group"}>
      <label>{label}</label>
      {children}
      {error && (
        <p className="error-msg" role="alert">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
}

export default function Inquiry() {
  // "Enquire" buttons on package cards send ?package=ID
  const [searchParams] = useSearchParams();
  const selectedPackage = packages.find((p) => String(p.id) === searchParams.get("package"));

  const [values, setValues] = useState({
    ...emptyForm,
        destination: selectedPackage ? selectedPackage.destination : searchParams.get("destination") || "",
    message: selectedPackage ? `I am interested in the "${selectedPackage.title}" package. ` : "",
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [attempted, setAttempted] = useState(false);

  const errors = validateInquiry(values);
  const showError = (field) => (touched[field] ? errors[field] : "");

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);

    // Show every error, even for fields the user never touched
    setTouched(Object.fromEntries(fieldNames.map((f) => [f, true])));

    if (Object.keys(errors).length > 0) return;

    // Frontend only: no backend call. The data is just kept in state.
   
    setSubmitted({ ...values });
  };

  const handleNewInquiry = () => {
    setValues(emptyForm);
    setTouched({});
    setSubmitted(null);
    setAttempted(false);
  };

  // ----- Success message -----
  if (submitted) {
    return (
      <section className="container section">
          <div className="success-box" role="status" aria-live="polite">
          <div className="success-icon">✅</div>
          <h2>Thank you, {submitted.name}!</h2>
          <p>Your travel inquiry has been submitted successfully. Our team will contact you at <strong>{submitted.email}</strong> soon.</p>

          <ul className="summary">
            <li><span>Destination</span> {submitted.destination}</li>
            <li><span>Travel date</span> {submitted.travelDate}</li>
            <li><span>Travelers</span> {submitted.travelers}</li>
          </ul>

          <div className="success-actions">
            <button className="btn" onClick={handleNewInquiry}>Send another inquiry</button>
            <Link to="/destinations" className="btn grey">Browse destinations</Link>
          </div>
        </div>
      </section>
    );
  }

  // ----- Form -----
  return (
    <section className="container section">
      <div className="section-head">
        <h2>Travel Inquiry</h2>
      </div>
      <p className="muted form-intro">Fill in the form and we will get back to you with the best options. Fields marked * are required.</p>
             {attempted && Object.keys(errors).length > 0 && (
        <div className="form-alert" role="alert">
          <span aria-hidden="true">⚠</span>
          Please fix {Object.keys(errors).length}{" "}
          {Object.keys(errors).length === 1 ? "field" : "fields"} below, then submit again.
        </div>
      )}
      <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Field label="Full Name *" error={showError("name")}>
            <input type="text" name="name" placeholder="Your name"
              value={values.name} onChange={handleChange} onBlur={handleBlur} />
          </Field>

          <Field label="Email *" error={showError("email")}>
            <input type="email" name="email" placeholder="you@example.com"
              value={values.email} onChange={handleChange} onBlur={handleBlur} />
          </Field>

          <Field label="Destination *" error={showError("destination")}>
            <select name="destination" value={values.destination} onChange={handleChange} onBlur={handleBlur}>
              <option value="">-- Select destination --</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name}>{d.name} ({d.location})</option>
              ))}
            </select>
          </Field>

          <Field label="Travel Date *" error={showError("travelDate")}>
            <input type="date" name="travelDate" min={getToday()}
              value={values.travelDate} onChange={handleChange} onBlur={handleBlur} />
          </Field>

          <Field label="Number of Travelers *" error={showError("travelers")}>
            <input type="number" name="travelers" min="1" max="20"
              value={values.travelers} onChange={handleChange} onBlur={handleBlur} />
          </Field>
        </div>

        <Field label="Message *" error={showError("message")}>
          <textarea name="message" rows="5" placeholder="Tell us about your trip plans, budget, or any special requests..."
            value={values.message} onChange={handleChange} onBlur={handleBlur} />
          <span className="char-count">{values.message.trim().length} / 500</span>
        </Field>

        <button type="submit" className="btn">Submit Inquiry</button>
      </form>
    </section>
  );
}