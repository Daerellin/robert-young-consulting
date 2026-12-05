import { useEffect, useRef, useState, type RefObject } from 'react'
import './App.css'

/** From resume (Robert_Young_Resume_2026.docx) */
const CONTACT_EMAIL = 'Robert.p.young1@gmail.com'
const CONTACT_PHONE = '904-326-9825'
/** PLACEHOLDER — LinkedIn not listed on resume; confirm with Robert */
const LINKEDIN_URL = 'https://www.linkedin.com/in/robert-young-infra'

const services = [
  {
    title: 'Azure & hybrid infrastructure leadership',
    body: 'Direction for Microsoft Azure estates and connected hybrid platforms—compute, access controls, monitoring, and lifecycle management—grounded in production ownership for clinical and business workloads.',
  },
  {
    title: 'Cloud cost, lifecycle & modernization',
    body: 'Cost-containment and technical-debt reduction: auto-shutdown controls, legacy server retirement, vendor-to-cloud migrations, and cutover of redundant network and telecom services. Documented results include $220K annual savings from a prior cloud cost program and $420K+ cumulative documented annual savings across roles.',
  },
  {
    title: 'Security operations & vulnerability programs',
    body: 'Hands-on experience standing up Rapid7 vulnerability management and SIEM, plus prior RMF-aligned work with Tenable/ACAS, HBSS, Active Directory / Entra ID, and access controls in regulated and defense environments.',
  },
  {
    title: 'Enterprise networking & automation',
    body: 'Cisco routing, switching, and firewalls; SD-WAN and VPN; DNS/DHCP; PowerShell and Azure Automation; ServiceNow CMDB hygiene—plus operating cadence that keeps cloud, systems, and networking work transparent and accountable.',
  },
  {
    title: 'Team leadership & capability building',
    body: 'Lead a six-person cloud and network engineering team. Build certification-based training plans, clarify job architecture, and coach engineers on Azure connectivity, network security, automation, and documentation.',
  },
]

function useReveal() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const show = () => node.classList.add('is-visible')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show()
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
    )

    observer.observe(node)
    // Failsafe so content never stays hidden if the observer misses
    const failsafe = window.setTimeout(show, 2200)
    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
    }
  }, [])

  return ref
}

function TopologyVisual() {
  return (
    <svg viewBox="0 0 640 520" fill="none" aria-hidden="true">
      <path
        className="topo-line"
        d="M40 420 C120 360, 160 300, 220 280 S340 250, 380 180 S480 80, 600 60"
      />
      <path
        className="topo-line"
        d="M20 300 C100 280, 140 220, 200 210 S300 230, 360 300 S470 390, 580 360"
      />
      <path
        className="topo-line"
        d="M80 120 C160 160, 200 240, 260 260 S380 240, 440 300 S520 420, 610 440"
      />
      <circle className="topo-node" cx="220" cy="280" r="5" />
      <circle className="topo-node" cx="380" cy="180" r="5" />
      <circle className="topo-node" cx="360" cy="300" r="5" />
      <circle className="topo-node" cx="440" cy="300" r="5" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const aboutRef = useReveal()
  const servicesRef = useReveal()
  const contactRef = useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <div className="site">
      <div className="atmosphere" aria-hidden="true">
        <div className="atmosphere__grid" />
        <div className="atmosphere__beam" />
      </div>

      <div className="shell">
        <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
          <div className="wrap nav__inner">
            <a className="nav__mark" href="#top">
              Robert Young
            </a>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
            <ul id="site-nav" className={`nav__links${menuOpen ? ' is-open' : ''}`}>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a className="nav__cta" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </header>

        <main id="top">
          <section className="hero" aria-labelledby="hero-name">
            <div className="hero__visual" aria-hidden="true">
              <div className="hero__visual-plane" />
              <div className="hero__topology">
                <TopologyVisual />
              </div>
            </div>

            <div className="wrap hero__content">
              <h1 id="hero-name" className="hero__name">
                Robert Young
              </h1>
              <p className="hero__title">Manager, Infrastructure and Cloud Services</p>
              <p className="hero__lede">
                Infrastructure and cloud services leader with 20+ years across healthcare, defense,
                and government. Azure-focused compute and hybrid operations—turning complex
                technical issues into practical decisions that improve reliability and reduce cost
                without weakening security.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>
                  Email Robert
                </a>
                <a className="btn btn--ghost" href="#services">
                  View expertise
                </a>
              </div>
            </div>
          </section>

          <section id="about" className="section" aria-labelledby="about-heading">
            <div className="wrap reveal" ref={aboutRef as RefObject<HTMLDivElement>}>
              <p className="section__label">About</p>
              <h2 id="about-heading" className="section__heading">
                Production ownership, not slideware
              </h2>
              <p className="section__intro">
                Hands-on depth in Microsoft Azure, hybrid infrastructure, enterprise networking,
                cybersecurity, virtualization, and automation—paired with disciplined team
                leadership and operational governance.
              </p>

              <div className="about__grid">
                <div className="about__copy">
                  <p>
                    As Manager, Infrastructure &amp; Cloud Services at Rogers Behavioral Health, I
                    lead a six-person cloud and network engineering team accountable for the
                    reliability, security, lifecycle management, and modernization of Microsoft
                    Azure and connected hybrid infrastructure that supports clinical and business
                    operations.
                  </p>
                  <p>
                    I own production stability and technical direction for Azure workloads—using
                    telemetry, diagnostics, and capacity data to isolate root causes and drive
                    vendors and internal teams to resolution. Earlier as Cloud Engineer II, I
                    administered the Azure environment end-to-end, stood up Rapid7 vulnerability
                    management and SIEM, led on-premises-to-cloud migrations, and delivered a cost
                    program that cut annual operating expense by $220,000.
                  </p>
                  <p>
                    Prior roles at General Dynamics IT (Fort Stewart Mission Training Complex) and
                    ManTech built the foundation: cross-domain Windows Server and RHEL estates,
                    RMF-aligned security, Cisco networking, PowerShell automation, ServiceNow CMDB,
                    and a virtualization strategy that cut physical-server use by more than 50%
                    while generating over $200,000 in annual savings.
                  </p>
                </div>

                <dl className="about__stats">
                  <div className="about__stat">
                    <dt>20+</dt>
                    <dd>Years of infrastructure &amp; technology leadership</dd>
                  </div>
                  <div className="about__stat">
                    <dt>$420K+</dt>
                    <dd>Cumulative documented annual savings</dd>
                  </div>
                  <div className="about__stat">
                    <dt>6</dt>
                    <dd>Person cloud &amp; network engineering team led today</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section id="services" className="section" aria-labelledby="services-heading">
            <div className="wrap reveal" ref={servicesRef as RefObject<HTMLDivElement>}>
              <p className="section__label">Services</p>
              <h2 id="services-heading" className="section__heading">
                Capabilities drawn from production work
              </h2>
              <p className="section__intro">
                Consulting engagements that mirror problems already solved in healthcare and
                defense environments—Azure compute and hybrid ops first, with security, networking,
                and team operating models as needed.
              </p>

              <ol className="services__list">
                {services.map((service, index) => (
                  <li className="services__item" key={service.title}>
                    <span className="services__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="contact" className="section contact" aria-labelledby="contact-heading">
            <div className="wrap reveal" ref={contactRef as RefObject<HTMLDivElement>}>
              <p className="section__label">Contact</p>
              <h2 id="contact-heading" className="section__heading">
                Discuss a scoped engagement
              </h2>
              <div className="contact__panel">
                <p className="contact__lede">
                  Best fit for Azure and hybrid infrastructure reviews, cloud cost and lifecycle
                  programs, security tooling rollouts, and leadership coaching for cloud and network
                  engineering teams. Share context on your environment, timeline, and the decision
                  you need to make.
                </p>
                <div className="contact__channels">
                  <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <a className="btn btn--ghost" href={`tel:+1${CONTACT_PHONE.replace(/-/g, '')}`}>
                    {CONTACT_PHONE}
                  </a>
                  <a
                    className="btn btn--ghost"
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>
                <p className="contact__note">
                  Email and phone are from Robert&apos;s resume. LinkedIn URL is a{' '}
                  <code>PLACEHOLDER</code> (
                  <code>{LINKEDIN_URL}</code>)—confirm or replace before public outreach.
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="wrap footer__inner">
            <span>Robert P. Young Jr. · Infrastructure &amp; Cloud Consulting</span>
            <span>Azure · Hybrid · Security · Networking</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
