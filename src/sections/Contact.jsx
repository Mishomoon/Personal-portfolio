
import { useState } from "react";
import "./Contact.css";
import { usePreferences } from "../context/PreferencesContext";

function Contact() {
  const { language } = usePreferences();
  const fi = language === "fi";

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
            (fi
              ? "Jotain meni pieleen. Yritä uudelleen."
              : "Something went wrong. Please try again.")
        );
      }
    } catch {
      setError(
        fi
          ? "Viestin lähettäminen epäonnistui. Tarkista internetyhteytesi ja yritä uudelleen."
          : "Unable to send your message. Please check your connection and try again."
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
            <span className="section-eyebrow">
              {fi ? "OTA YHTEYTTÄ" : "GET IN TOUCH"}
            </span>

            <h2>{fi ? "Ollaan yhteydessä!" : "Let's connect!"}</h2>

            <p>
              {fi
                ? "Etsin parhaillani harjoittelupaikkoja, urani alkuvaiheen työtehtäviä ja mahdollisuuksia kehittyä IT-alalla. Jos sinulla on tarjota mahdollisuus, projekti tai haluat muuten vain verkostoitua, kuulisin siitä mielelläni."
                : "I'm currently looking for internship opportunities, entry-level roles and opportunities to grow in the IT field. If you have an opportunity, a project or simply want to connect, I'd love to hear from you."}
            </p>

            {submitted ? (
              <div className="contact-success" role="status">
                <div className="success-icon">
                  <span>✓</span>
                </div>

                <span className="success-eyebrow">
                  {fi ? "VIESTI LÄHETETTY" : "MESSAGE SENT"}
                </span>

                <h3>
                  {fi ? "Kiitos yhteydenotostasi!" : "Thank you for reaching out!"}
                </h3>

                <p>
                  {fi
                    ? "Viestisi on vastaanotettu. Palaan asiaan mahdollisimman pian."
                    : "Your message has been received. I'll get back to you as soon as I can."}
                </p>

                <button
                  type="button"
                  className="contact-submit"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                  }}
                >
                  {fi ? "Lähetä toinen viesti" : "Send another message"}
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
                  <label htmlFor="contact-name">
                    {fi ? "Nimi" : "Your name"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder={fi ? "Kirjoita nimesi" : "Your name"}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    {fi ? "Sähköpostiosoite" : "Email address"}
                  </label>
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
                    {fi ? "Mistä haluaisit keskustella?" : "What would you like to discuss?"}
                  </label>

                  <select
                    id="contact-topic"
                    name="topic"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {fi ? "Valitse aihe" : "Choose a topic"}
                    </option>
                    <option value="Job opportunity">
                      {fi ? "Työmahdollisuus" : "Job opportunity"}
                    </option>
                    <option value="Internship">
                      {fi ? "Harjoittelu" : "Internship"}
                    </option>
                    <option value="Collaboration">
                      {fi ? "Yhteistyö" : "Collaboration"}
                    </option>
                    <option value="Networking">
                      {fi ? "Verkostoituminen" : "Networking"}
                    </option>
                    <option value="Other">
                      {fi ? "Muu aihe" : "Other"}
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">
                    {fi ? "Viestisi" : "Your message"}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder={
                      fi ? "Kirjoita viestisi..." : "Write your message..."
                    }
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
                  {sending
                    ? fi ? "Lähetetään..." : "Sending..."
                    : fi ? "Lähetä viesti" : "Send message"}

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
                {fi ? "Ota yhteyttä LinkedInissä" : "Connect with me"}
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
                {fi ? "Tutustu projekteihini" : "Explore my repositories"}
                <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="contact-group">
              <span className="contact-label">
                {fi ? "SIJAINTI" : "LOCATION"}
              </span>
              <p>Oulu, Finland</p>
            </div>

            <div className="contact-cv">
              <span className="contact-label">
                {fi ? "LATAA ANSIOLUETTELO" : "DOWNLOAD MY CV"}
              </span>

              <div className="cv-links">
                <a href="/cv/Mashair_Jafer_CV_2026.pdf" download>
                  {fi ? "Englanninkielinen CV" : "English CV"}
                  <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 2V12M4.5 8.5L8 12L11.5 8.5M3 14H13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                <a href="/cv/Ansioluettelo_Mashair_Jafer.pdf" download>
                  {fi ? "Suomenkielinen CV" : "Finnish CV"}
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
