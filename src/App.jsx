import { useState } from 'react';

const whatsappNumber = '919947503040';
const asset = (name) => `${import.meta.env.BASE_URL}${name}`;
const whatsappLink = (message = 'Hello Elegant Dental Care, I would like to book an appointment.') =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const treatments = [
  { name: 'Dental Implants', image: 'service-implants.jpg', note: 'Restore a missing tooth' },
  { name: 'Root-canal Treatment', image: 'service-root-canal.jpg', note: 'Care for a damaged tooth' },
  { name: 'Dental Alignment', image: 'service-alignment.jpg', note: 'Braces and aligners' },
  { name: 'Crowns & Bridges', image: 'service-crowns.jpg', note: 'Protect and restore teeth' },
  { name: 'Dentures', image: 'service-dentures.jpg', note: 'Partial and complete options' },
  { name: 'Restorative Dentistry', image: 'service-restorative.jpg', note: 'Fillings and extractions' },
  { name: 'Tooth Sensitivity', image: 'service-sensitivity.jpg', note: 'Help for sensitive teeth' },
  { name: 'Gum Disease', image: 'service-gum.jpg', note: 'Gum health treatments' },
];

const reviews = [
  'Quality service, friendly staff, affordable treatment also',
];

function WhatsAppButton({ children, className = '' }) {
  return (
    <a className={`button button--whatsapp ${className}`} href={whatsappLink()} target="_blank" rel="noreferrer">
      <i className="bi bi-whatsapp" aria-hidden="true" />
      {children}
      <i className="bi bi-arrow-up-right button__arrow" aria-hidden="true" />
    </a>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Elegant Dental Care home">
            <img src={asset('clinic-logo.png')} alt="Elegant Dental Care & Implant Centre" />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#treatments" onClick={closeMenu}>Treatments</a>
            <a href="#dentist" onClick={closeMenu}>About Dr. Sajid</a>
            <a href="#reviews" onClick={closeMenu}>Reviews</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="button button--whatsapp nav-book" href={whatsappLink()} target="_blank" rel="noreferrer" onClick={closeMenu}>
              <i className="bi bi-whatsapp" aria-hidden="true" />Book on WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero__inner">
            <div className="hero__copy">
              <div className="eyebrow"><span>15+ years of trust</span><i /></div>
              <h1>Care for<br />every smile.</h1>
              <p>Thoughtful dental care for everyday health and long-term comfort, close to home in Vizhinjam.</p>
              <div className="hero__actions">
                <WhatsAppButton>Book an appointment</WhatsAppButton>
                <a className="button button--outline" href="tel:04712485550"><i className="bi bi-telephone" aria-hidden="true" />Call 0471 2485550</a>
              </div>
              <div className="hero__note"><i className="bi bi-clock" aria-hidden="true" />Appointments by phone or WhatsApp</div>
            </div>
            <div className="hero__visual">
              <img className="hero__image" src={asset('clinic-team.png')} alt="Dental care team with a patient at Elegant Dental Care" />
              <div className="hero__caption"><span className="hero__caption-mark"><i className="bi bi-heart-pulse" aria-hidden="true" /></span><span><strong>Care for every age</strong><small>Friendly, professional dental care</small></span></div>
              <div className="hero__sun" aria-hidden="true" />
            </div>
          </div>
          <div className="hero__wash" aria-hidden="true" />
        </section>

        <section className="section treatments" id="treatments">
          <div className="container">
            <div className="section-heading section-heading--center">
              <span className="eyebrow eyebrow--center">Our treatments</span>
              <h2>Care for your smile,<br className="desktop-break" /> at every stage.</h2>
              <p>Explore the dental services available at Elegant Dental Care &amp; Implant Centre.</p>
            </div>
            <div className="treatment-grid">
              {treatments.map((treatment, index) => (
                <a className="treatment-card" href={whatsappLink(`Hello, I would like to enquire about ${treatment.name}.`)} key={treatment.name} target="_blank" rel="noreferrer">
                  <div className="treatment-card__image-wrap"><img src={asset(treatment.image)} alt="" loading="lazy" /><span className="treatment-card__number">0{index + 1}</span></div>
                  <div className="treatment-card__body"><div><h3>{treatment.name}</h3><p>{treatment.note}</p></div><span className="treatment-card__arrow"><i className="bi bi-arrow-up-right" aria-hidden="true" /></span></div>
                </a>
              ))}
            </div>
            <div className="treatments__cta"><span>Have a question about a treatment?</span><a href={whatsappLink()} target="_blank" rel="noreferrer">Ask us on WhatsApp <i className="bi bi-arrow-right" aria-hidden="true" /></a></div>
          </div>
        </section>

        <section className="dentist section" id="dentist">
          <div className="container dentist__inner">
            <div className="dentist__portrait"><img src={asset('doctor-sajid.jpg')} alt="Dr. Mohamed Sajid" loading="lazy" /><span className="dentist__portrait-label"><i className="bi bi-patch-check" aria-hidden="true" />Clinic profile</span></div>
            <div className="dentist__copy">
              <span className="eyebrow">Meet your dentist <i /></span>
              <h2>Dr. Mohamed Sajid</h2>
              <p className="dentist__credentials">BDS <span>·</span> Implantologist</p>
              <div className="short-rule" />
              <p className="dentist__description">Dr. Sajid is the clinic’s founder and chief dental surgeon, with a special interest in implantology.</p>
              <p className="dentist__detail">At Elegant Dental Care, he works with a team of associates to provide dental care for the Vizhinjam community.</p>
              <a className="text-link" href="https://elegantdentalcare.in/Assets/html/about.html#founder" target="_blank" rel="noreferrer">About the clinic <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
            </div>
            <div className="dentist__accent" aria-hidden="true"><span>ED</span><small>Elegant Dental<br />Care &amp; Implant Centre</small></div>
          </div>
        </section>

        <section className="reviews section" id="reviews">
          <div className="container reviews__inner">
            <div className="reviews__intro">
              <span className="eyebrow">Patient experiences</span>
              <h2>Kind words,<br />shared by patients.</h2>
              <a className="text-link" href="https://maps.app.goo.gl/PxemGN1Y1gHB8BYK8" target="_blank" rel="noreferrer">Read Google reviews <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
            </div>
            <div className="reviews__content">
              <div className="rating-line"><span className="rating-line__stars" aria-label="5 out of 5 stars">★★★★★</span><strong>4.9</strong><span>· 64 Google reviews</span></div>
              <div className="review-quotes">
                {reviews.map((review) => <blockquote key={review}><span className="quote-mark">“</span><p>{review}</p><cite><span className="google-g">G</span>Google review</cite></blockquote>)}
              </div>
              <p className="reviews__note">Review excerpts and rating shown from the clinic’s public Google listing.</p>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact__inner">
            <div className="contact__intro">
              <span className="eyebrow">Visit Elegant</span>
              <h2>We’re here<br />to help you smile.</h2>
              <WhatsAppButton>Enquire on WhatsApp</WhatsAppButton>
            </div>
            <div className="contact__details">
              <div className="contact-block"><span className="contact-icon"><i className="bi bi-geo-alt" aria-hidden="true" /></span><div><h3>Find us</h3><p>Mulloor P.O., Mukkola<br />Vizhinjam, Kerala 695521</p><a className="text-link" href="https://maps.app.goo.gl/PxemGN1Y1gHB8BYK8" target="_blank" rel="noreferrer">Get directions <i className="bi bi-arrow-up-right" aria-hidden="true" /></a></div></div>
              <div className="contact-block"><span className="contact-icon"><i className="bi bi-telephone" aria-hidden="true" /></span><div><h3>Call or WhatsApp</h3><a className="contact-number" href="tel:04712485550">0471 2485550</a><a className="contact-number" href={whatsappLink()} target="_blank" rel="noreferrer">+91 99475 03040</a></div></div>
              <div className="contact-block contact-block--hours"><span className="contact-icon"><i className="bi bi-clock" aria-hidden="true" /></span><div><h3>Opening hours</h3><p><strong>Monday – Saturday</strong><br />10:00 am – 1:30 pm<br />2:30 pm – 6:00 pm</p><p><strong>Sunday</strong><br />Closed</p></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner"><a href="#home" className="footer-brand"><img src={asset('clinic-logo.png')} alt="Elegant Dental Care & Implant Centre" /></a><p>Dental care for the Vizhinjam community.</p><div className="footer-links"><a href="https://maps.app.goo.gl/PxemGN1Y1gHB8BYK8" target="_blank" rel="noreferrer">Location</a><a href="mailto:elegantdhc@gmail.com">Email</a><a href="tel:04712485550">Call</a></div><span className="copyright">© Elegant Dental Care &amp; Implant Centre</span></div>
      </footer>
      <div className="mobile-booking-bar"><a href="tel:04712485550" aria-label="Call clinic"><i className="bi bi-telephone" aria-hidden="true" /><span>Call</span></a><WhatsAppButton>Book an appointment</WhatsAppButton></div>
    </>
  );
}
