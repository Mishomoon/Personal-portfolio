
import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setSending(true);
    setError("");

    try {
      const response = await fetch("https://formspree.io/f/xoewpeql", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        const data = await response.json();
        setError(
          data.errors?.map((item) => item.message).join(", ") ||
            "Something went wrong. Please try again."
        );
      }
    } catch {
      setError(
        "Unable to send your message. Please check your connection and try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-layout">

          <div className="contact-intro">
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h2>Let's connect!</h2>

            <p>
              I'm currently looking for internship opportunities,
              entry-level roles and opportunities to grow in the IT field.
              If you have an opportunity, a project or simply want to connect,
              I'd love to hear from you.
            </p>

            {submitted ? (
              <div className="contact-success" role="status">
                <div className="success-icon">
                  <span>✓</span>
                </div>

                <span className="success-eyebrow">MESSAGE SENT</span>

                <h3>Thank you for reaching out!</h3>

                <p>
                  Your message has been received.
                  I'll get back to you as soon as I can.
                </p>

                <button
                  type="button"
                  className="contact-submit"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                  }}
                >
                  Send another message
                  <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="hidden"
                  name="_subject"
                  value="New portfolio enquiry"
                />

                <div className="form-group">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-topic">
                    What would you like to discuss?
                  </label>

                  <select
                    id="contact-topic"
                    name="topic"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Choose a topic
                    </option>
                    <option>Job opportunity</option>
                    <option>Internship</option>
                    <option>Collaboration</option>
                    <option>Networking</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Your message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message..."
                    rows="4"
                    required
                  />
                </div>

                {error && (
                  <p className="contact-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send message"}

                  {!sending && (
                    <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="contact-details">

            <div className="contact-group">
              <span className="contact-label">EMAIL</span>
              <a href="mailto:mashairjafer3@gmail.com">
                mashairjafer3@gmail.com
                <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="contact-group">
              <span className="contact-label">LINKEDIN</span>
              <a
                href="https://www.linkedin.com/in/mashair-jafer-9097232aa/"
                target="_blank"
                rel="noreferrer"
              >
                Connect with me
                <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="contact-group">
              <span className="contact-label">GITHUB</span>
              <a
                href="https://github.com/Mishomoon"
                target="_blank"
                rel="noreferrer"
              >
                Explore my repositories
                <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="contact-group">
              <span className="contact-label">LOCATION</span>
              <p>Oulu, Finland</p>
            </div>

            <div className="contact-cv">
              <span className="contact-label">DOWNLOAD MY CV</span>

              <div className="cv-links">
                <a href="/cv/Mashair_Jafer_CV_2026.pdf" download>
                  English CV
                  <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 2V12M4.5 8.5L8 12L11.5 8.5M3 14H13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                <a href="/cv/Ansioluettelo_Mashair_Jafer.pdf" download>
                  Finnish CV
                  <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 2V12M4.5 8.5L8 12L11.5 8.5M3 14H13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
