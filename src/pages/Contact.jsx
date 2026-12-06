import { useState } from "react";
import { Link } from "react-router-dom";
import { isValidEmail } from "../utils/validateInquiry.js";

const emptyForm = { name: "", email: "", subject: "", message: "" };
const fields = Object.keys(emptyForm);

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Name is required.";
  else if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters.";

  if (!v.email.trim()) e.email = "Email is required.";
    else if (!isValidEmail(v.email)) e.email = "Enter a valid email address.";
  if (!v.subject) e.subject = "Please choose a subject.";

  if (!v.message.trim()) e.message = "Message is required.";
  else if (v.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
  return e;
}

const infoCards = [
  { icon: "📍", title: "Visit Us", lines: ["Smart Travel Office", "Pune, Maharashtra, India"] },
  { icon: "📞", title: "Call Us", lines: ["+91 00000 00000", "Mon – Sat, 9 AM – 6 PM"] },
  { icon: "✉️", title: "Email Us", lines: ["hello@smarttravel.example", "We reply within 24 hours"] },
];

const hours = [
  ["Monday – Friday", "9:00 AM – 6:00 PM"],
  ["Saturday", "10:00 AM – 4:00 PM"],
  ["Sunday", "Closed"],
];

const faqs = [
  { q: "How do I book a tour package?", a: "Open a package, click Enquire Now and fill in the form. Our team will contact you with the next steps." },
  { q: "Are the prices final?", a: "Prices shown are estimates per person. The final cost depends on travel dates, group size and room choices." },
  { q: "Can I customize a package?", a: "Yes. Mention your changes in the inquiry message and we will suggest options." },
  { q: "How quickly will you reply?", a: "We aim to answer every inquiry within 24 hours on working days." },
];

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(null);
     const [attempted, setAttempted] = useState(false);     

  const errors = validate(values);
  const showError = (f) => (touched[f] ? errors[f] : "");

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = (e) => {
    e.preventDefault();
        setAttempted(true);
    setTouched(Object.fromEntries(fields.map((f) => [f, true])));
    setAttempted(false);
    if (Object.keys(errors).length > 0) return;

    // Frontend only: nothing is sent anywhere
   
    setSent({ ...values });
    setValues(emptyForm);
    setTouched({});
  };

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="ct-hero">
        <div className="ct-hero-inner">
          <span className="ct-pill">Contact</span>
          <h1>Let's Talk About Your <span>Trip</span></h1>
          <p>Questions, ideas or special requests? We would love to hear from you.</p>
        </div>
      </section>

      {/* ===== Info cards ===== */}
      <section className="ct-info">
        {infoCards.map((c) => (
          <div className="ct-info-card" key={c.title}>
            <span className="ct-info-icon">{c.icon}</span>
            <h3>{c.title}</h3>
            {c.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        ))}
      </section>

      {/* ===== Form + side panel ===== */}
      <section className="container section">
        <div className="ct-main">
          {/* Form */}
          <div className="ct-form-box">
            <h2>Send Us a Message</h2>

            {sent ? (
                            <div className="ct-success" role="status" aria-live="polite">
                <div className="ct-success-icon">✅</div>
                <h3>Thank you, {sent.name}!</h3>
                <p>Your message has been received. We will reply to <strong>{sent.email}</strong> soon.</p>
                <button className="btn" onClick={() => setSent(null)}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                                {attempted && Object.keys(errors).length > 0 && (
                  <div className="form-alert" role="alert">
                    <span aria-hidden="true">⚠</span>
                    Please fix {Object.keys(errors).length}{" "}
                    {Object.keys(errors).length === 1 ? "field" : "fields"} below, then send again.
                  </div>
                )}
                <div className="ct-row">
                  <div className={showError("name") ? "form-group has-error" : "form-group"}>
                    <label>Full Name *</label>
                    <input type="text" name="name" placeholder="Your name"
                      value={values.name} onChange={handleChange} onBlur={handleBlur} />
                    {showError("name") && <p className="error-msg">⚠ {errors.name}</p>}
                  </div>

                  <div className={showError("email") ? "form-group has-error" : "form-group"}>
                    <label>Email *</label>
                    <input type="email" name="email" placeholder="you@example.com"
                      value={values.email} onChange={handleChange} onBlur={handleBlur} />
                    {showError("email") && <p className="error-msg">⚠ {errors.email}</p>}
                  </div>
                </div>

                <div className={showError("subject") ? "form-group has-error" : "form-group"}>
                  <label>Subject *</label>
                  <select name="subject" value={values.subject} onChange={handleChange} onBlur={handleBlur}>
                    <option value="">-- Choose a subject --</option>
                    <option>General question</option>
                    <option>Tour package help</option>
                    <option>Custom trip request</option>
                    <option>Feedback</option>
                  </select>
                  {showError("subject") && <p className="error-msg">⚠ {errors.subject}</p>}
                </div>

                <div className={showError("message") ? "form-group has-error" : "form-group"}>
                  <label>Message *</label>
                  <textarea name="message" rows="5" placeholder="How can we help you?"
                    value={values.message} onChange={handleChange} onBlur={handleBlur} />
                  {showError("message") && <p className="error-msg">⚠ {errors.message}</p>}
                </div>

                <button type="submit" className="btn">Send Message ✈️</button>
              </form>
            )}
          </div>

          {/* Side panel */}
          <aside className="ct-side">
            <div className="ct-side-card dark">
              <h3>🕒 Office Hours</h3>
              <ul>
                {hours.map(([day, time]) => (
                  <li key={day}><span>{day}</span><strong>{time}</strong></li>
                ))}
              </ul>
            </div>

            <div className="ct-side-card">
              <h3>🌐 Follow Us</h3>
              <p>Get travel ideas and offers.</p>
              <div className="ct-social">
                <a href="#" onClick={(e) => e.preventDefault()}>📘 Facebook</a>
                <a href="#" onClick={(e) => e.preventDefault()}>📸 Instagram</a>
                <a href="#" onClick={(e) => e.preventDefault()}>🐦 Twitter</a>
              </div>
            </div>

            <div className="ct-side-card accent">
              <h3>🧭 Planning a trip?</h3>
              <p>The inquiry form is the fastest way to get a plan.</p>
              <Link to="/inquiry" className="btn small">Travel Inquiry</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="ct-faq-wrap">
        <div className="container section">
          <h2 className="ct-title">Frequently Asked Questions</h2>
          <div className="ct-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}