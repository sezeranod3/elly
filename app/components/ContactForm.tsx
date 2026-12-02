"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

    if (!formId || formId === "YOUR_FORM_ID") {
      setMessage("Contact form is not connected yet. Please contact us by phone.");
      return;
    }

    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setMessage("Thank you! Your message has been sent successfully.");
        form.reset();
      } else {
        setMessage("Message could not be sent. Please try again.");
      }
    } catch {
      setMessage("Connection error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Full Name
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            required
          />
        </label>

        <label>
          Email Address
          <input
            type="email"
            name="email"
            placeholder="Your email"
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          Phone Number
          <input
            type="tel"
            name="phone"
            placeholder="+250..."
            required
          />
        </label>

        <label>
          Service Needed
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            <option>CCTV Installation</option>
            <option>Network Installation</option>
            <option>Wi-Fi & Router Setup</option>
            <option>Access Control</option>
            <option>Alarm Systems</option>
            <option>Maintenance & Support</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <label>
        Project Location
        <input
          type="text"
          name="location"
          placeholder="District / City in Rwanda"
        />
      </label>

      <label>
        Tell us about your project
        <textarea
          name="message"
          placeholder="Describe what you need..."
          required
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
        <span>→</span>
      </button>

      {message && <p className="form-message">{message}</p>}
    </form>
  );
}