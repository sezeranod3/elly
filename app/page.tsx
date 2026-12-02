import WelcomeSlideshow from "./components/WelcomeSlideshow";
import ContactForm from "./components/ContactForm";

const services = [
  {
    number: "01",
    icon: "◉",
    title: "CCTV Installation",
    description:
      "Professional CCTV camera installation for homes, offices, shops and businesses.",
  },
  {
    number: "02",
    icon: "⌁",
    title: "Network Solutions",
    description:
      "Design, installation and configuration of reliable network infrastructure.",
  },
  {
    number: "03",
    icon: "⬡",
    title: "Security Systems",
    description:
      "Modern security systems, access control and alarm solutions.",
  },
  {
    number: "04",
    icon: "◉",
    title: "Wi-Fi & Router Setup",
    description:
      "Strong and reliable wireless coverage for your home and workplace.",
  },
  {
    number: "05",
    icon: "⚙",
    title: "Maintenance",
    description:
      "Technical maintenance, troubleshooting and ongoing system support.",
  },
  {
    number: "06",
    icon: "⌘",
    title: "IT Support",
    description:
      "Professional technical assistance for your technology needs.",
  },
];

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <img
            src="/elly-logo.svg"
            alt="ELLY COMPANY logo"
            className="brand-logo"
          />

          <span className="brand-name">
            <strong>ELLY COMPANY</strong>
            <small>NETWORK & SECURITY SOLUTIONS</small>
            <em>Connecting Rwanda. Securing Your World.</em>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#why-us">Why Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-cta">
          ☎ &nbsp; +250 785 781 783
        </a>
      </header>

      {/* WELCOME */}
      <WelcomeSlideshow />

      {/* INTRO */}
      <section className="intro-band">
        <div>
          <span className="eyebrow">WELCOME TO ELLY COMPANY</span>
          <h2>Technology for a safer and more connected Rwanda.</h2>
        </div>
        <a href="#about" className="intro-link">
          Discover Our Company <span>→</span>
        </a>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="section-heading centered">
          <span className="eyebrow">OUR SERVICES</span>
          <h2>What We Offer</h2>
          <p>
            Comprehensive networking and security solutions to keep you
            connected, protected and confident.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-icon">{service.icon}</div>
              <div className="service-body">
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">
                  Learn More <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?auto=format&fit=crop&w=1200&q=85"
            alt="Modern city and technology infrastructure"
          />
          <div className="location-badge">
            <span>●</span> Kigali, Rwanda
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">ABOUT ELLY COMPANY</span>
          <h2>Technology for a Safer Rwanda</h2>

          <p>
            ELLY COMPANY is a Rwanda-based network and security solutions
            company focused on helping homes, businesses and organisations
            stay connected and protected.
          </p>

          <p>
            We provide networking, CCTV installation, Wi-Fi configuration,
            security systems and technical support with a commitment to
            professional service.
          </p>

          <div className="leadership">
            <div className="leader">
              <span className="leader-icon">♙</span>
              <div>
                <small>CHIEF EXECUTIVE OFFICER</small>
                <strong>Ntibeshya Elyse</strong>
              </div>
            </div>

            <div className="leader">
              <span className="leader-icon">⌘</span>
              <div>
                <small>IT ENGINEER</small>
                <strong>Sezerano Daniel</strong>
              </div>
            </div>
          </div>

          <a href="#contact" className="dark-cta">
            Work With Us <span>→</span>
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading centered">
          <span className="eyebrow">OUR WORK</span>
          <h2>Solutions That Make a Difference</h2>
          <p>
            Explore the types of installations and technology solutions
            offered by ELLY COMPANY.
          </p>
        </div>

        <div className="project-grid">
          <article className="project-card project-main">
            <img
              src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1100&q=85"
              alt="CCTV surveillance camera"
            />
            <div>
              <span>SECURITY</span>
              <h3>CCTV & Surveillance</h3>
            </div>
          </article>

          <article className="project-card">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85"
              alt="Network and IT infrastructure"
            />
            <div>
              <span>NETWORKING</span>
              <h3>Network Infrastructure</h3>
            </div>
          </article>

          <article className="project-card">
            <img
              src="https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85"
              alt="Smart technology installation"
            />
            <div>
              <span>SMART SYSTEMS</span>
              <h3>Modern Security Systems</h3>
            </div>
          </article>
        </div>

        <p className="project-note">
          Illustrative service images. Actual company project photos can be
          added as they become available.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section" id="why-us">
        <div className="why-intro">
          <span className="eyebrow">WHY ELLY COMPANY</span>
          <h2>Your Safety. Our Priority.</h2>
          <p>
            We believe that reliable technology and professional support
            should make everyday life safer and easier.
          </p>
          <a href="#contact" className="why-link">
            Talk to Our Team →
          </a>
        </div>

        <div className="why-items">
          <article>
            <span>01</span>
            <h3>Reliable Solutions</h3>
            <p>Technology solutions designed around your needs.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Professional Service</h3>
            <p>Careful installation and attention to detail.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Customer Focus</h3>
            <p>We listen, understand and work toward your goals.</p>
          </article>

          <article>
            <span>04</span>
            <h3>Local Support</h3>
            <p>Rwanda-based service and technical assistance.</p>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-intro">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's Secure Your World.</h2>
          <p>
            Have a project or need professional technical support? Contact
            ELLY COMPANY and tell us how we can help.
          </p>

          <div className="contact-detail">
            <span>CALL US</span>
            <a href="tel:+250785781783">+250 785 781 783</a>
          </div>

          <div className="contact-detail">
            <span>EMAIL US</span>
            <a href="mailto:sezeranod3@gmail.com">
              sezeranod3@gmail.com
            </a>
          </div>

          <div className="contact-detail">
            <span>LOCATION</span>
            <p>Kigali, Rwanda</p>
          </div>

          <div className="contact-detail">
            <span>COMPANY LEADERSHIP</span>
            <p>CEO: Ntibeshya Elyse</p>
            <p>IT Engineer: Sezerano Daniel</p>
          </div>
        </div>

        <ContactForm />
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <img
              src="/elly-logo.svg"
              alt="ELLY COMPANY logo"
              className="brand-logo"
            />

            <span className="brand-name">
              <strong>ELLY COMPANY</strong>
              <small>NETWORK & SECURITY SOLUTIONS</small>
              <em>Connecting Rwanda. Securing Your World.</em>
            </span>
          </a>

          <p>
            Professional networking, CCTV installation and security
            solutions in Rwanda.
          </p>

          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ELLY COMPANY. All rights reserved.</span>
          <span>Kigali, Rwanda · +250 785 781 783</span>
        </div>
      </footer>
    </>
  );
}