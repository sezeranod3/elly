"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=2000&q=90",
    label: "Rwanda's Trusted Security Partner",
    title: "Network & Security Solutions",
    description:
      "Professional networking, CCTV installation and advanced security systems for a safer Rwanda.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=2000&q=90",
    label: "Protect What Matters",
    title: "Smart CCTV & Surveillance",
    description:
      "Reliable surveillance solutions that help protect homes, offices and businesses.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=90",
    label: "Stay Connected",
    title: "Reliable Network Infrastructure",
    description:
      "Professional network installation, Wi-Fi setup and technical support for your organisation.",
  },
];

export default function WelcomeSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`hero-slide ${active === index ? "active" : ""}`}
          style={{ backgroundImage: `url("${slide.image}")` }}
          aria-hidden={active !== index}
        >
          <div className="hero-overlay" />

          <div className="hero-content" key={active}>
            <span className="hero-kicker">
              <span className="rwanda-dot" /> {slide.label}
            </span>

            <h1>
              {index === 0 ? (
                <>
                  ELLY COMPANY
                  <br />
                  <span>Network & Security</span>
                  <br />
                  Solutions
                </>
              ) : (
                slide.title
              )}
            </h1>

            <p>{slide.description}</p>

            <div className="hero-buttons">
              <a href="#services" className="hero-primary">
                Our Services <span>→</span>
              </a>

              <a href="#contact" className="hero-secondary">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      ))}

      <div className="hero-trust">
        <div>
          <span className="trust-icon">◆</span>
          <span>Reliable Security</span>
        </div>
        <div>
          <span className="trust-icon">ϟ</span>
          <span>Fast Support</span>
        </div>
        <div>
          <span className="trust-icon">◉</span>
          <span>Professional Team</span>
        </div>
      </div>

      <div className="hero-controls">
        <span>ELLY COMPANY · RWANDA</span>
        <div className="hero-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              className={active === index ? "active" : ""}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}