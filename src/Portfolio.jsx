import { useState } from 'react'
import './Portfolio.css'

const services = [
  {
    number: '01',
    title: 'Website design',
    description: 'Clean, responsive websites and landing pages shaped around your brand.',
    detail: 'Web design',
    icon: 'web',
  },
  {
    number: '02',
    title: 'Graphic design',
    description: 'Social posts, banners, and visual content designed with Canva.',
    detail: 'Visual design',
    icon: 'content',
  },
  {
    number: '03',
    title: 'Social media',
    description: 'Thoughtful content planning and page management across social platforms.',
    detail: 'Social strategy',
    icon: 'social',
  },
  {
    number: '04',
    title: 'Meta advertising',
    description: 'Campaign setup, audience targeting, and lead generation for Meta platforms.',
    detail: 'Paid campaigns',
    icon: 'ads',
  },
  {
    number: '05',
    title: 'AI digital marketing agency',
    description: 'Complete AI-powered digital marketing strategy, content, and brand growth services.',
    detail: 'Zensik services',
    icon: 'agency',
  },
]

const skills = [
  { name: 'AI tools and ChatGPT', icon: 'ai' },
  { name: 'Zensik AI Digital Marketing Services/Agency', icon: 'agency' },
  { name: 'Social Media Ads', icon: 'ads' },
  { name: 'Social media management', icon: 'social' },
  { name: 'Meta and Google Ads', icon: 'ads' },
  { name: 'Canva design', icon: 'content' },
  { name: 'SEO and content creation', icon: 'search' },
  { name: 'Excel, Word, and PowerPoint', icon: 'office' },
  { name: 'Tally Prime', icon: 'office' },
  { name: 'Data entry and reporting', icon: 'office' },
]

const education = [
  {
    name: 'Bachelor of Arts (B.A.)',
    place: 'S. U. College, Hilsa (Nalanda)',
    time: '2026 – Present · Semester 1',
  },
  {
    name: 'Higher Secondary · 12th',
    place: 'Utkramit Uchcha Madhayamik Vidhyalay Rasalpur, Fatuha (Patna)',
    time: 'Bihar School Examination Board',
  },
  {
    name: 'Matriculation · 10th',
    place: 'Rajkiyakrit High School Tope (Patna)',
    time: 'Bihar School Examination Board',
  },
  {
    name: 'ADCA Diploma',
    place: 'One-Year Diploma in Computer Application',
    time: 'Computer applications',
  },
]

const projects = [
  {
    number: '01',
    title: 'Social media page management',
    description: 'Brand page setup, content scheduling, reels, and audience engagement.',
    tags: ['Social media', 'Content'],
    icon: 'social',
  },
  {
    number: '02',
    title: 'Meta Ads campaigns',
    description: 'Facebook and Instagram campaign setup, audience targeting, and lead forms.',
    tags: ['Meta Ads', 'Campaigns'],
    icon: 'ads',
  },
  {
    number: '03',
    title: 'Canva creative design',
    description: 'Social posts, banners, and visual creatives for digital platforms.',
    tags: ['Canva', 'Design'],
    icon: 'content',
  },
  {
    number: '04',
    title: 'Responsive website design',
    description: 'User-friendly websites and landing pages for desktop and mobile.',
    tags: ['Web design', 'Responsive'],
    icon: 'web',
  },
  {
    number: '05',
    title: 'GMB — Zensik AI Digital Marketing',
    description: 'Google Business Profile setup, local visibility, review management, posts, and business growth.',
    tags: ['GMB', 'Google Business', 'Local Marketing'],
    icon: 'agency',
  },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/zensik01/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61592313002488' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranjan-kumar-a86a30426/' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCvPH5rLCVDtwlJQ-GfC4iUA' },
]

const currentYear = new Date().getFullYear()

function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'portfolio-arrow portfolio-arrow--diagonal' : 'portfolio-arrow'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" />
    </svg>
  )
}

function SkillIcon({ name }) {
  const icons = {
    web: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 9v11" />
        <circle cx="6" cy="6.5" r=".5" />
      </>
    ),
    content: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    social: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="4" />
        <circle cx="8.5" cy="10" r="1.5" />
        <path d="m21 15-5-5L5 20" />
      </>
    ),
    ads: (
      <>
        <path d="m4 3 6.2 16 2.3-6.5L19 10.2 4 3Z" />
        <path d="m13 13 5.5 5.5" />
      </>
    ),
    ai: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" />
        <path d="M19 15v5M16.5 17.5h5" />
      </>
    ),
    agency: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 16V8l4 5 4-5v8" />
      </>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5M8.5 10.8h4.6M10.8 8.5v4.6" />
      </>
    ),
    office: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 3v18M9 15h12" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className="portfolio-skill-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  )
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [emailDraft, setEmailDraft] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const message = [
      `Name: ${name}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `How I can help: ${formData.get('details')}`,
    ].join('\n')
    const subject = encodeURIComponent(`Website enquiry from ${name}`)
    setEmailDraft(
      `mailto:ranjankumar2001ee@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`,
    )
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="portfolio">
      <header className="portfolio-header">
        <div className="portfolio-shell portfolio-header-inner">
          <a className="portfolio-brand" href="#home" onClick={closeMenu} aria-label="ZENSIK home">
            <img src={`${import.meta.env.BASE_URL}images/zensik-logo.png`} alt="" />
            <span><strong>ZENSIK</strong><small>DESIGN · CREATE · GROW</small></span>
          </a>
          <button
            className="portfolio-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav
            className={menuOpen ? 'portfolio-nav portfolio-nav--open' : 'portfolio-nav'}
            id="portfolio-navigation"
            aria-label="Main navigation"
          >
            {[
              ['Services', '#services'],
              ['About', '#about'],
              ['Education', '#education'],
              ['Projects', '#projects'],
            ].map(([label, href]) => (
              <a href={href} key={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="portfolio-nav-contact" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <Arrow diagonal />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="portfolio-hero portfolio-shell" id="home">
          <div className="portfolio-hero-copy">
            <p className="portfolio-kicker"><span /> AI &amp; DIGITAL MARKETING CREATOR</p>
            <h1>Ideas into<br /><span>digital impact.</span></h1>
            <p className="portfolio-hero-description">
              Hi, I&apos;m Ranjan Kumar. I&apos;m building practical skills in digital
              marketing, creative design, and web experiences that help brands grow.
            </p>
            <div className="portfolio-hero-actions">
              <a className="portfolio-button" href="#contact">Let&apos;s work together <Arrow /></a>
              <a className="portfolio-quiet-link" href="#projects">Explore my work <span>↓</span></a>
            </div>
            <div className="portfolio-hero-footnote">
              <span className="portfolio-status-dot" />
              Open to learning, collaboration, and new opportunities
            </div>
          </div>
          <div className="portfolio-hero-art">
            <div className="portfolio-image-backdrop" />
            <img
              className="portfolio-portrait"
              src={`${import.meta.env.BASE_URL}images/ranjan-portrait.png`}
              alt="Ranjan Kumar, AI and digital marketing creator"
              fetchPriority="high"
            />
            <div className="portfolio-image-caption">
              <span className="portfolio-caption-icon">Z</span>
              <span><strong>Ranjan Kumar</strong><small>Digital marketer · Creator</small></span>
              <span className="portfolio-caption-arrow"><Arrow diagonal /></span>
            </div>
            <span className="portfolio-orbit portfolio-orbit--one" />
            <span className="portfolio-orbit portfolio-orbit--two" />
          </div>
          <div className="portfolio-hero-side-note">01 — DIGITAL · CREATIVE · GROWTH</div>
        </section>

        <section className="portfolio-services portfolio-section" id="services">
          <div className="portfolio-shell">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-kicker"><span /> WHAT I CAN DO</p>
                <h2>Practical skills.<br /><span>Thoughtful work.</span></h2>
              </div>
              <p>
                A growing toolkit for creating a clear, consistent digital presence
                for your brand.
              </p>
            </div>
            <div className="portfolio-service-grid">
              {services.map((service) => (
                <article className="portfolio-service-card" key={service.number}>
                  <div className="portfolio-card-top">
                    <span>{service.number}</span>
                    <SkillIcon name={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="portfolio-card-detail">{service.detail}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-about portfolio-section" id="about">
          <div className="portfolio-shell portfolio-about-layout">
            <div className="portfolio-about-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/ranjan-portrait.png`}
                alt="Ranjan Kumar at his workspace"
                loading="lazy"
              />
              <span>CURIOUS BY NATURE · CREATIVE BY PRACTICE</span>
            </div>
            <div className="portfolio-about-copy">
              <p className="portfolio-kicker"><span /> A LITTLE ABOUT ME</p>
              <h2>Learning today.<br /><span>Creating for tomorrow.</span></h2>
              <p>
                I&apos;m an aspiring digital marketer with a One-Year Diploma in
                Computer Application (ADCA), currently pursuing a Bachelor of Arts.
                I enjoy exploring how AI tools, design, and digital platforms can
                help businesses connect with people.
              </p>
              <p>
                As a fresher, I&apos;m building hands-on experience with social media,
                Meta Ads, Canva, and responsive websites—one project at a time.
              </p>
              <div className="portfolio-skills">
                {skills.map((skill) => (
                  <span key={skill.name}>
                    <SkillIcon name={skill.icon} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-education portfolio-section" id="education">
          <div className="portfolio-shell">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-kicker"><span /> LEARNING &amp; FOUNDATIONS</p>
                <h2>Always building<br /><span>my foundation.</span></h2>
              </div>
              <p>My academic journey and computer application training.</p>
            </div>
            <div className="portfolio-education-list">
              {education.map((item, index) => (
                <article className="portfolio-education-item" key={item.name}>
                  <span className="portfolio-education-number">0{index + 1}</span>
                  <div><h3>{item.name}</h3><p>{item.place}</p></div>
                  <span className="portfolio-education-time">{item.time}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-projects portfolio-section" id="projects">
          <div className="portfolio-shell">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-kicker"><span /> SELECTED WORK</p>
                <h2>Learning by<br /><span>doing.</span></h2>
              </div>
              <p>
                Practical project work across social media, advertising, design,
                and website creation.
              </p>
            </div>
            <div className="portfolio-project-grid">
              {projects.map((project) => (
                <article className="portfolio-project-card" key={project.number}>
                  <div className="portfolio-project-top">
                    <span>{project.number}</span>
                    <SkillIcon name={project.icon} />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-contact portfolio-section" id="contact">
          <div className="portfolio-shell portfolio-contact-layout">
            <div className="portfolio-contact-copy">
              <p className="portfolio-kicker"><span /> HAVE A PROJECT IN MIND?</p>
              <h2>Let&apos;s make<br /><span>something great.</span></h2>
              <p>I&apos;d love to hear what you&apos;re working on. Tell me a little about it.</p>
              <a className="portfolio-email-link" href="mailto:ranjankumar2001ee@gmail.com">
                ranjankumar2001ee@gmail.com <Arrow diagonal />
              </a>
              <a className="portfolio-phone-link" href="tel:+918936844485">+91 89368 44485</a>
              <div className="portfolio-socials" aria-label="Social profiles">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    {social.label}<Arrow diagonal />
                  </a>
                ))}
                <a href="https://api.whatsapp.com/send?phone=918936844485" target="_blank" rel="noreferrer">
                  WhatsApp<Arrow diagonal />
                </a>
              </div>
            </div>
            <form className="portfolio-contact-form" onSubmit={handleSubmit}>
              <label htmlFor="portfolio-name">Your name</label>
              <input id="portfolio-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" required />
              <label htmlFor="portfolio-email">Email address</label>
              <input id="portfolio-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" required />
              <label htmlFor="portfolio-phone">Phone number</label>
              <input id="portfolio-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" required />
              <label htmlFor="portfolio-details">How can I help?</label>
              <textarea id="portfolio-details" name="details" rows="3" placeholder="Tell me a little about your project..." required />
              <button className="portfolio-button" type="submit">Prepare email <Arrow /></button>
              <p className="portfolio-form-note">
                This form opens an email draft on your device. It doesn&apos;t store or send submissions.
              </p>
              {emailDraft && (
                <p className="portfolio-draft-notice" role="status">
                  Your email draft is ready. <a href={emailDraft}>Open your email app <Arrow /></a>
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-shell portfolio-footer-inner">
          <a className="portfolio-brand" href="#home">
            <img src={`${import.meta.env.BASE_URL}images/zensik-logo.png`} alt="" />
            <span><strong>ZENSIK</strong><small>DESIGN · CREATE · GROW</small></span>
          </a>
          <p>Building my digital future, one idea at a time.</p>
          <a className="portfolio-back-top" href="#home">Back to top ↑</a>
          <span className="portfolio-copyright">© {currentYear} ZENSIK</span>
        </div>
      </footer>
    </div>
  )
}

export default Portfolio
