// ─────────────────────────────────────────
// Facts Strip
// ─────────────────────────────────────────
export function FactsStrip() {
  const facts = [
    { icon: '✈️', text: 'Fly into Gilgit Airport' },
    { icon: '🌡️', text: 'Best Season: April – October' },
    { icon: '🛡️', text: 'Safe & Welcoming Region' },
    { icon: '🏕️', text: 'Camping & Luxury Lodges' },
    { icon: '📸', text: 'UNESCO Heritage Sites' },
    { icon: '🧗', text: 'World-class Trekking' },
  ]

  return (
    <div className="facts-strip">
      <div className="container">
        <div className="facts-strip__inner">
          <span className="facts-strip__label">Quick Facts</span>
          <ul className="facts-strip__items">
            {facts.map(f => (
              <li key={f.text} className="facts-strip__item">
                <span>{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
// Destinations
// ─────────────────────────────────────────
const DESTINATIONS = [
  {
    id:       'hunza',
    imgFile:  '/images/hunzaValley.jpg',
    imgAlt:   'Hunza Valley with Rakaposhi mountain in background',
    name:     'Hunza Valley',
    meta:     '2,438m · 3–4 days',
    desc:     'Altit & Baltit forts, apricot orchards, and the legendary view of Rakaposhi.',
    featured: true,
  },
  {
    id:      'attabad',
    imgFile: '/images/lake-4.jpg',
    imgAlt:  'Attabad Lake turquoise water',
    name:    'Attabad Lake',
    meta:    '2,168m · Day trip',
  },
  {
    id:      'skardu',
    imgFile: '/images/skd-1.jpg',
    imgAlt:  'Skardu valley and Kachura lake',
    name:    'Skardu',
    meta:    '2,228m · 5–7 days',
  },
  {
    id:      'fairy',
    imgFile: '/images/fairymedow.jpg',
    imgAlt:  'Fairy Meadows green meadow with Nanga Parbat',
    name:    'Fairy Meadows',
    meta:    '3,300m · 2–3 days',
  },
  {
    id:      'naran',
    imgFile: '/images/narankagan.jpg',
    imgAlt:  'Naran Kaghan valley',
    name:    'Naran & Kaghan',
    meta:    '2,409m · 3–4 days',
  },
]

export function Destinations() {
  return (
    <section className="destinations section-spacing" id="destinations">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="label">Must-Visit Places</span>
            <h2 className="section-title">
              Iconic <em>Destinations</em><br />to <span>Discover</span>
            </h2>
          </div>
          <a href="#" className="btn btn-outline">View All Destinations →</a>
        </div>

        <div className="dest-grid">
          {DESTINATIONS.map(dest => (
            <div
              key={dest.id}
              className={`dest-card ${dest.featured ? 'dest-card--featured' : 'dest-card--small'}`}
            >
              <div className="dest-card__img">
                <img src={dest.imgFile} alt={dest.imgAlt} />
              </div>

              <div className="dest-card__overlay">
                <h3 className="dest-card__name">{dest.name}</h3>
                <p className="dest-card__meta">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                    <circle cx="5" cy="4" r="2.5"/>
                    <path d="M5 10S1 6.5 1 4a4 4 0 018 0C9 6.5 5 10 5 10z"/>
                  </svg>
                  {dest.meta}
                </p>
                {dest.featured && dest.desc && (
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginTop: '8px', lineHeight: '1.6' }}>
                    {dest.desc}
                  </p>
                )}
              </div>

              <div className="dest-card__arrow">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────
// Experiences
// ─────────────────────────────────────────
// ─────────────────────────────────────────
// Experiences
// ─────────────────────────────────────────
const EXPERIENCES = [
  {
    id:      'k2',
    imgFile: '/images/k2-basecamp.jpg',
    imgAlt:  'K2 base camp trek through Baltoro glacier',
    badge:   { text: 'Adventure', cls: 'badge-teal' },
    title:   'K2 Base Camp Trek',
    desc:    'Trek through the Baltoro Glacier to the foot of the world\'s most demanding mountain. One of the greatest wilderness journeys on Earth.',
    duration:'21 days',
    price:   '25000',
  },
  {
    id:      'silkroad',
    imgFile: '/images/baltit-fort.jpg',
    imgAlt:  'Baltit Fort in Hunza Valley',
    badge:   { text: 'Heritage', cls: 'badge-amber' },
    title:   'Silk Road History Tour',
    desc:    'Walk ancient trade routes. Explore Baltit Fort, Altit Fort, and centuries-old Buddhist rock carvings at Chilas.',
    duration:'7 days',
    price:   '13280',
  },
  {
    id:      'naltar',
    imgFile: '/images/naltar.jpg',
    imgAlt:  'Naltar ski slopes with snow-covered peaks',
    badge:   { text: 'Winter Sports', cls: 'badge-amber' },
    title:   'Naltar Ski Resort',
    desc:    'Pakistan\'s premier ski destination. Fresh powder, dramatic peaks, and the most affordable ski experience in Asia.',
    duration:'3–5 days',
    price:   '18000',
  },
  {
    id:      'kayak',
    imgFile: '/images/lake-4.jpg',
    imgAlt:  'Kayaking on Attabad Lake turquoise water',
    badge:   { text: 'Nature', cls: 'badge-teal' },
    title:   'Attabad Lake Kayaking',
    desc:    'Paddle across strikingly turquoise waters created by a 2010 landslide. One of the most surreal lakes in Asia.',
    duration:'1 day',
    price:   '4500',
  },
  {
    id:      'festival',
    imgFile: '/images/cherry-blossom-in-hunza-1.jpg.webp',
    imgAlt:  'Hunza apricot blossom festival with locals',
    badge:   { text: 'Culture', cls: 'badge-amber' },
    title:   'Hunza Harvest Festival',
    desc:    'Celebrate cherry blossom and apricot harvest alongside locals. Polo matches, traditional music and dance.',
    duration:'4–5 days',
    price:   '22000',
  },
  {
    id:      'stars',
    imgFile: '/images/pic14.jpg',
    imgAlt:  'Milky Way over dark skies in Gilgit-Baltistan',
    badge:   { text: 'Stargazing', cls: 'badge-teal' },
    title:   'Dark Sky Astro Camps',
    desc:    'No light pollution for hundreds of kilometers. Some of Asia\'s darkest skies — Milky Way guaranteed.',
    duration:'2–3 nights',
    price:   '19500',
  },
]

export function Experiences() {
  return (
    <section className="experiences section-spacing" id="experiences">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="label">Curated Experiences</span>
            <h2 className="section-title">
              Unforgettable <em>Adventures</em><br /><span>Beyond Compare</span>
            </h2>
          </div>
          <a href="#" className="btn btn-outline">All Experiences →</a>
        </div>

        <div className="exp-grid">
          {EXPERIENCES.map(exp => (
            <article key={exp.id} className="exp-card">
              <div className="exp-card__thumb">
                <img src={exp.imgFile} alt={exp.imgAlt} />
                <span className={`badge ${exp.badge.cls} exp-card__badge`}>
                  {exp.badge.text}
                </span>
              </div>
              <div className="exp-card__body">
                <h3 className="exp-card__title">{exp.title}</h3>
                <p className="exp-card__desc">{exp.desc}</p>
                <div className="exp-card__footer">
                  <span className="exp-card__meta">⏱ {exp.duration}</span>
                  <span className="exp-card__price">
                    From {exp.price} <span>/ person</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────
// Culture
// ─────────────────────────────────────────
// ─────────────────────────────────────────
// Culture
// ─────────────────────────────────────────
const CULTURE_FACTS = [
  { icon: '🗣️', name: '23 Languages',    desc: 'Shina, Balti, Burushaski, Wakhi and more — a linguistic paradise.' },
  { icon: '🎵', name: 'Sitar & Rubab',   desc: 'Traditional mountain instruments played at every celebration.' },
  { icon: '🍲', name: 'Unique Cuisine',  desc: 'Chapshuro, Dirams, Mamtu — flavors found nowhere else in Pakistan.' },
  { icon: '🎪', name: 'Polo Festival',   desc: 'Shandur Top hosts the world\'s highest polo match at 3,700m.' },
]

export function Culture() {
  return (
    <section className="culture section-spacing" id="culture">
      <div className="container">
        <div className="culture__inner">

          {/* Image column */}
          <div className="culture__img-wrap">
            <img
              src="/images/pic11.jpg"
              alt="Local people in traditional Hunza dress"
            />
          </div>

          <div className="culture__text">
            <span className="label" style={{ color: 'rgba(255,255,255,0.4)' }}>Living Heritage</span>
            <h2 className="culture__title">
              Ancient Cultures,<br /><em>Living Traditions</em>
            </h2>
            <p className="culture__desc">
              Gilgit-Baltistan sits at the crossroads of four great mountain ranges and
              the ancient Silk Road. The result is a mosaic of cultures, languages, and
              traditions found nowhere else — preserved in high valleys for millennia.
            </p>

            <div className="culture__facts">
              {CULTURE_FACTS.map(f => (
                <div key={f.name} className="culture__fact">
                  <div className="culture__fact-icon">{f.icon}</div>
                  <p className="culture__fact-name">{f.name}</p>
                  <p className="culture__fact-desc">{f.desc}</p>
                </div>
              ))}
            </div>

            <a href="#" className="btn btn-primary">Explore Culture →</a>
          </div>

        </div>
      </div>
    </section>
  )
}
/// ─────────────────────────────────────────
// Peaks
// ─────────────────────────────────────────
const PEAKS = [
  {
    id:         'k2',
    imgFile:    '/images/k2.jpg',
    imgAlt:     'K2 mountain south face',
    name:       'K2',
    altitude:   '8,611m',
    rank:       '2nd highest peak on Earth',
    difficulty: 'Extreme',
    diffCls:    'diff--extreme',
  },
  {
    id:         'nanga',
    imgFile:    '/images/nangaparbat.jpg',
    imgAlt:     'Nanga Parbat Rupal face',
    name:       'Nanga Parbat',
    altitude:   '8,126m',
    rank:       '9th highest peak on Earth',
    difficulty: 'Extreme',
    diffCls:    'diff--extreme',
  },
  {
    id:         'broad',
    imgFile:    '/images/broad-peak.jpg',
    imgAlt:     'Broad Peak from Concordia',
    name:       'Broad Peak',
    altitude:   '8,051m',
    rank:       '12th highest peak on Earth',
    difficulty: 'Very Hard',
    diffCls:    'diff--hard',
  },
  {
    id:         'rakaposhi',
    imgFile:    '/images/Rakaposhi.jpg',
    imgAlt:     'Rakaposhi from Hunza valley road',
    name:       'Rakaposhi',
    altitude:   '7,788m',
    rank:       '27th highest peak on Earth',
    difficulty: 'Hard',
    diffCls:    'diff--hard',
  },
]

export function Peaks() {
  return (
    <section className="peaks section-spacing" id="peaks">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="label">Mighty Karakoram</span>
            <h2 className="section-title">
              The World's Highest<br /><em>Mountain Kingdom</em>
            </h2>
          </div>
          <a href="#" className="btn btn-outline">All Peaks →</a>
        </div>

        <div className="peaks-grid">
          {PEAKS.map(peak => (
            <div key={peak.id} className="peak-card">
              <div className="peak-card__img">
                <img src={peak.imgFile} alt={peak.imgAlt} />
              </div>
              <div className="peak-card__body">
                <h3 className="peak-card__name">{peak.name}</h3>
                <p className="peak-card__altitude">{peak.altitude}</p>
                <p className="peak-card__rank">{peak.rank}</p>
                <span className={`peak-card__difficulty ${peak.diffCls}`}>
                  {peak.difficulty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
// ─────────────────────────────────────────
// Gallery
// ─────────────────────────────────────────
const GALLERY_ITEMS = [
  { id: 1, imgFile: '/images/autumn.jpg', imgAlt: 'Hunza Valley sunrise golden hour',       caption: 'Hunza at golden hour' },
  { id: 2, imgFile: '/images/biafo.jpg', imgAlt: 'Biafo glacier ice formations',            caption: 'Biafo Glacier' },
  { id: 3, imgFile: '/images/baltit-fort.jpg', imgAlt: 'Baltit Fort close-up Hunza',              caption: 'Baltit Fort' },
  { id: 4, imgFile: '/images/hunza-7.jpg', imgAlt: 'Attabad Lake wide aerial view',           caption: 'Shangrilla' },
  { id: 5, imgFile: '/images/cherry-blossom-in-hunza-1.jpg.webp', imgAlt: 'Hunza cherry blossom apricot trees',      caption: 'Cherry Blossom Season' },
  { id: 6, imgFile: '/images/deosai.jpg', imgAlt: 'Deosai Plains wildflowers brown bears',   caption: 'Deosai Plains' },
]

export function Gallery() {
  return (
    <section className="gallery section-spacing" id="gallery">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="label">Photo Gallery</span>
            <h2 className="section-title">
              Every Frame a <em>Masterpiece</em>
            </h2>
          </div>
          <a href="#" className="btn btn-outline">Full Gallery →</a>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map(item => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-item__img">
                <img src={item.imgFile} alt={item.imgAlt} />
              </div>
              <span className="gallery-item__caption">{item.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
// ─────────────────────────────────────────
// Plan Trip
// ─────────────────────────────────────────
export function PlanTrip() {
  return (
    <section className="plan section-spacing" id="plan">
      <div className="container">
        <div className="plan__inner">

          <div className="plan__info">
            <span className="label">Trip Planner</span>
            <h2 className="section-title">
              Ready to <em>Discover</em><br />
              <span>Gilgit-Baltistan?</span>
            </h2>
            <p className="section-subtitle">
              Our local guides will craft your perfect journey — whether you're
              after an easy family valley drive or a challenging high-altitude expedition.
            </p>

            <ul className="plan__contact">
              {[
                { icon: '📞', text: '+92 343 978 232' },
                { icon: '✉️', text: 'hello@discovergb.pk' },
                { icon: '📍', text: 'Skardu City, Gilgit-Baltistan, Pakistan' },
              ].map(item => (
                <li key={item.text} className="plan__contact-item">
                  <span className="plan__contact-icon">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="form-card">
            <h3 className="form-card__title">Get a Free Itinerary</h3>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input id="firstName" type="text" className="form-input" placeholder="Ahmed" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lastName">Last Name</label>
                <input id="lastName" type="text" className="form-input" placeholder="Khan" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input id="email" type="email" className="form-input" placeholder="ahmed@example.com" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="travelDate">Travel Month</label>
                <input id="travelDate" type="month" className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="groupSize">Group Size</label>
                <select id="groupSize" className="form-select">
                  <option value="">Select…</option>
                  <option>Solo traveler</option>
                  <option>2 people</option>
                  <option>3–5 people</option>
                  <option>6–10 people</option>
                  <option>Group 10+</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="destination">Destination Interest</label>
              <select id="destination" className="form-select">
                <option value="">Select…</option>
                <option>Hunza Valley</option>
                <option>K2 / Baltoro Trek</option>
                <option>Skardu & Shigar</option>
                <option>Fairy Meadows</option>
                <option>Full GB Grand Tour</option>
                <option>Custom Itinerary</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="budget">Budget (USD / person)</label>
              <select id="budget" className="form-select">
                <option value="">Select…</option>
                <option>Under $500</option>
                <option>$500 – $1,000</option>
                <option>$1,000 – $2,500</option>
                <option>$2,500 – $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
            >
              Request Free Itinerary →
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────
const TESTIMONIALS = [
  {
    id:       'klaus',
    flag:     '🇩🇪',
    text:     'Standing at K2 Base Camp was the most profound moment of my life. The guides were exceptional, the landscape otherworldly. GB will change you forever.',
    name:     'Klaus Hoffmann',
    location: 'Munich, Germany',
  },
  {
    id:       'sophie',
    flag:     '🇬🇧',
    text:     'Hunza Valley in cherry blossom season — I have traveled to 60 countries and nothing compares. The people, the food, the mountains. Absolute perfection.',
    name:     'Sophie Whitfield',
    location: 'London, United Kingdom',
  },
  {
    id:       'david',
    flag:     '🇺🇸',
    text:     'We did the Fairy Meadows trek as a family. The view of Nanga Parbat at sunrise brought us all to tears. Genuinely one of the best travel experiences of our lives.',
    name:     'David & Lisa Park',
    location: 'California, USA',
  },
]

export function Testimonials() {
  return (
    <section className="testimonials section-spacing">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="label">Traveler Stories</span>
            <h2 className="section-title">
              Words from Those Who<br /><em>Answered the Call</em>
            </h2>
          </div>
        </div>

        <div className="testi-grid">
          {TESTIMONIALS.map(t => (
            <article key={t.id} className="testi-card">
              <div className="testi-card__header">
                <span className="testi-card__flag">{t.flag}</span>
                <span className="testi-card__stars">★★★★★</span>
              </div>
              <blockquote className="testi-card__text">"{t.text}"</blockquote>
              <div className="testi-card__author">
                <div className="testi-card__avatar">
                  <img src={`/images/testimonial-${t.id}.jpg`} alt={t.name} />
                </div>
                <div>
                  <p className="testi-card__name">{t.name}</p>
                  <p className="testi-card__location">{t.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────
// CTA Section
// ─────────────────────────────────────────
export function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__bg">
        <img src="/images/skd-4.jpg"
          alt="K2 mountain at dusk"
        />
      </div>
      <div className="cta-section__overlay" />

      <div className="cta-section__content">
        <div className="container">
          <h2 className="cta-section__title">
            Your Mountain Adventure<br /><em>Starts Here</em>
          </h2>
          <p className="cta-section__sub">
            Don't just dream about it. Gilgit-Baltistan is waiting — with
            glaciers older than civilization and peaks that pierce the clouds.
          </p>
          <div className="cta-section__actions">
            <a href="#plan"         className="btn btn-primary btn-lg">Plan My Trip →</a>
            <a href="#destinations" className="btn btn-ghost-white btn-lg">Explore Destinations</a>
          </div>
        </div>
      </div>
    </section>
  )
}
// ─────────────────────────────────────────
// Footer
// ─────────────────────────────────────────
const FOOTER_COLS = [
  {
    heading: 'Explore',
    links: ['Hunza Valley', 'Skardu', 'Fairy Meadows', 'K2 Base Camp', 'Attabad Lake', 'Deosai Plains'],
  },
  {
    heading: 'Experiences',
    links: ['Trekking & Hiking', 'Cultural Tours', 'Photography Tours', 'Winter Sports', 'Jeep Safaris', 'Camping'],
  },
  {
    heading: 'Information',
    links: ['Travel Guide', 'Best Time to Visit', 'Visa & Entry', 'Safety Tips', 'About Us', 'Contact'],
  },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">

          <div>
            <p className="footer__brand-name">🏔 DiscoverGB</p>
            <p className="footer__desc">
              Your gateway to Gilgit-Baltistan — Pakistan's mountain paradise.
              Expert-guided travel in one of Earth's most magnificent regions.
            </p>
            <div className="footer__social">
              {[
                { label: 'Facebook',  char: 'f' },
                { label: 'Instagram', char: '◻' },
                { label: 'Twitter',   char: '𝕏' },
                { label: 'YouTube',   char: '▶' },
              ].map(s => (
                <a key={s.label} href="#" className="social-link" aria-label={s.label}>
                  {s.char}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLS.map(col => (
            <div key={col.heading} className="footer__col">
              <h4>{col.heading}</h4>
              <ul className="footer__links">
                {col.links.map(link => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} DiscoverGilgitBaltistan. Made with ❤️ in Pakistan.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}