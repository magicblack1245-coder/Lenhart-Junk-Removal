import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Ban,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Clock3,
  Facebook,
  Hammer,
  House,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Refrigerator,
  Sofa,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
  XIcon,
} from 'lucide-react';

const PHONE_NUMBER = '740-279-0904';
const PHONE_LINK = 'tel:+17402790904';
const FACEBOOK_LINK = 'https://www.facebook.com/share/1AUd3UDnFD/';

const images = {
  truck: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F19ad46bc838a4dcd89f8860ede655413?format=webp&width=800&height=1200',
  mossGutter: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F329b94e4457e42b88f6d3eebc64b53cf?format=webp&width=800&height=1200',
  roofGutter: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F963b400d90054ff4bf69b3366c66623c?format=webp&width=800&height=1200',
  clearedGutter: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2Fd6cacd697193479ca27daf69523043bc?format=webp&width=800&height=1200',
  mossRoof: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F2a0143c262ec45c3973f99b5bd80e97c?format=webp&width=800&height=1200',
  leafDeck: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F10bdb193472c4896b52c651e7eb09946?format=webp&width=800&height=1200',
  cleanDeck: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2F6bee539d9bb3403ca549a1efbf39bd87?format=webp&width=800&height=1200',
  deckWork: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2Ffee4c4f06ad84a6f884f902635e364e8?format=webp&width=800&height=1200',
  dropOff: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2Ff89e9712cf914c78adb3a4c1e7d46ae6?format=webp&width=800&height=1200',
  driveway: 'https://cdn.builder.io/api/v1/image/assets%2F0906d12dbe8a4a1fbd07e5c20c2fe6e7%2Fee118e34146a4217a9375fb7ec1ae9ba?format=webp&width=800&height=1200',
};

type Route = '/' | '/about' | '/services' | '/gallery' | '/contact' | '/privacy';

type Service = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  tag: string;
};

const services: Service[] = [
  {
    title: 'Junk Removal',
    description: 'Clear unwanted household items, clutter, and miscellaneous junk without the stress of doing it alone.',
    image: images.dropOff,
    icon: Trash2,
    tag: 'Clear the clutter',
  },
  {
    title: 'Hauling Services',
    description: 'A practical hauling option for bulky materials and items that need to be moved out of your space.',
    image: images.truck,
    icon: Truck,
    tag: 'Move it out',
  },
  {
    title: 'Trash Removal',
    description: 'Tidy up accumulated trash and unwanted materials around residential properties and outdoor spaces.',
    image: images.leafDeck,
    icon: Ban,
    tag: 'Fresh start',
  },
  {
    title: 'Furniture Delivery',
    description: 'Get furniture where it needs to go with a helpful delivery solution for your next move or project.',
    image: images.driveway,
    icon: Sofa,
    tag: 'Move with ease',
  },
  {
    title: 'Appliance Removal',
    description: 'Make room for what is next by getting unwanted appliances out of your home or property.',
    image: images.deckWork,
    icon: Refrigerator,
    tag: 'Make room',
  },
];

const faqs = [
  {
    question: 'What kinds of items can be removed?',
    answer: 'Lenhart Junk Removal can help with unwanted furniture, appliances, household clutter, trash, and other bulky items. Share the details when you request a quote so the job can be discussed clearly.',
  },
  {
    question: 'How do I request a quote?',
    answer: 'Call 740-279-0904 or use the quote form to send your name, contact details, service needs, and a few notes about the items. A clear description helps make the conversation easier.',
  },
  {
    question: 'Do you serve areas outside Lancaster?',
    answer: 'Lenhart Junk Removal is based in Lancaster, Ohio and serves Lancaster and surrounding areas. Call to discuss your location and service needs.',
  },
  {
    question: 'Can I schedule furniture or appliance help?',
    answer: 'Yes. Furniture delivery and appliance removal are both available services. Include the item type and preferred date when you reach out.',
  },
];

const pageMeta: Record<Route, { title: string; description: string }> = {
  '/': {
    title: 'Lenhart Junk Removal | Lancaster, Ohio',
    description: 'Fast, reliable junk removal, hauling, trash removal, furniture delivery, and appliance removal in Lancaster, Ohio.',
  },
  '/about': {
    title: 'About Lenhart Junk Removal | Lancaster, Ohio',
    description: 'Learn how Lenhart Junk Removal makes clearing unwanted items and hauling needs easier in Lancaster, Ohio.',
  },
  '/services': {
    title: 'Junk Removal Services | Lenhart Junk Removal',
    description: 'Explore junk removal, hauling, trash removal, furniture delivery, and appliance removal services in Lancaster, Ohio.',
  },
  '/gallery': {
    title: 'Gallery | Lenhart Junk Removal',
    description: 'See the kind of cleanouts, hauling, furniture, and property projects Lenhart Junk Removal can help with.',
  },
  '/contact': {
    title: 'Request a Quote | Lenhart Junk Removal',
    description: 'Contact Lenhart Junk Removal in Lancaster, Ohio for a free quote on junk removal and hauling services.',
  },
  '/privacy': {
    title: 'Privacy Policy | Lenhart Junk Removal',
    description: 'Privacy information for visitors contacting Lenhart Junk Removal.',
  },
};

function getRoute(pathname: string): Route {
  const supportedRoutes: Route[] = ['/', '/about', '/services', '/gallery', '/contact', '/privacy'];
  return supportedRoutes.includes(pathname as Route) ? (pathname as Route) : '/';
}

function useNavigation() {
  const [route, setRoute] = useState<Route>(() => getRoute(window.location.pathname));
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const handlePopState = (): void => {
      setRoute(getRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: Route): void => {
    if (nextRoute === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTransitioning(true);
    window.setTimeout(() => {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => setTransitioning(false), 380);
    }, 180);
  };

  return { route, navigate, transitioning };
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark ${compact ? 'brand-mark-compact' : ''}`}>
      <img src="/lenhart-logo.png" alt="Lenhart Junk Removal logo" />
    </span>
  );
}

function Header({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems: Array<{ label: string; route: Route }> = [
    { label: 'Home', route: '/' },
    { label: 'About us', route: '/about' },
    { label: 'Services', route: '/services' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Contact', route: '/contact' },
  ];

  const handleNav = (nextRoute: Route): void => {
    setMenuOpen(false);
    navigate(nextRoute);
  };

  return (
    <header className="site-header">
      <div className="nav-shell">
        <button className="brand-button" type="button" onClick={() => handleNav('/')} aria-label="Go to Lenhart Junk Removal home">
          <BrandMark compact />
          <span className="brand-copy">
            <strong>LENHART</strong>
            <span>JUNK REMOVAL</span>
          </span>
        </button>

        <nav className={`desktop-nav ${menuOpen ? 'desktop-nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              className={`nav-link ${route === item.route ? 'nav-link-active' : ''}`}
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-phone" href={PHONE_LINK}>
            <Phone size={16} strokeWidth={2.5} />
            <span>{PHONE_NUMBER}</span>
          </a>
          <button className="button button-red button-small nav-quote" type="button" onClick={() => handleNav('/contact')}>
            Get a free quote <ArrowUpRightIcon />
          </button>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className={`mobile-nav ${menuOpen ? 'mobile-nav-visible' : ''}`}>
        {navItems.map((item) => (
          <button className={`mobile-nav-link ${route === item.route ? 'mobile-nav-link-active' : ''}`} type="button" key={item.route} onClick={() => handleNav(item.route)}>
            {item.label}
            <ChevronRight size={17} />
          </button>
        ))}
        <a className="mobile-call-link" href={PHONE_LINK}>
          <Phone size={17} /> Call {PHONE_NUMBER}
        </a>
      </div>
    </header>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight size={17} strokeWidth={2.6} className="arrow-up-right" />;
}

function ButtonLink({ children, route, navigate, variant = 'red' }: { children: ReactNode; route: Route; navigate: (route: Route) => void; variant?: 'red' | 'dark' | 'light' }) {
  return (
    <button className={`button button-${variant}`} type="button" onClick={() => navigate(route)}>
      {children}
      <ArrowRight size={17} strokeWidth={2.5} />
    </button>
  );
}

function SectionHeading({ eyebrow, title, intro, align = 'left' }: { eyebrow: string; title: string; intro?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
      <h2>{title.split(' ').slice(0, -2).join(' ')} <span>{title.split(' ').slice(-2).join(' ')}</span></h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function Burst({ green = false }: { green?: boolean }) {
  return <span className={`burst ${green ? 'burst-green' : ''}`} aria-hidden="true" />;
}

function Doodle() {
  return (
    <svg className="doodle" viewBox="0 0 120 60" aria-hidden="true">
      <path d="M4 50C22 18 52 10 58 28c5 15-18 20-14 4 6-22 42-30 68-14" />
      <path d="M100 8l13 11-16 5" />
    </svg>
  );
}

function PageLoader() {
  return (
    <div className="page-loader" aria-label="Loading Lenhart Junk Removal" role="status">
      <div className="loader-ring loader-ring-one" />
      <div className="loader-ring loader-ring-two" />
      <BrandMark />
      <div className="loader-wordmark">LENHART <span>JUNK REMOVAL</span></div>
      <div className="loader-progress"><span /></div>
    </div>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="faq-section section-pad">
      <div className="content-width faq-layout">
        <SectionHeading eyebrow="Good to know" title="Questions, cleared up." intro="A few quick answers before you get in touch." />
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item ${isOpen ? 'faq-item-open' : ''}`} key={faq.question}>
                <button className="faq-question" type="button" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : index)}>
                  <span>{faq.question}</span>
                  <span className="faq-icon">{isOpen ? <XIcon size={18} /> : <ChevronDown size={19} />}</span>
                </button>
                <div className="faq-answer" aria-hidden={!isOpen}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomePage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main>
      <section className="hero-section">
        <div className="content-width">
          <div className="hero-panel">
            <Burst green />
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" />Lancaster, Ohio & surrounding areas</p>
              <h1>Fast, <mark>reliable</mark> junk removal <em>without the runaround.</em></h1>
              <p className="hero-intro">From unwanted furniture to household junk and appliances, we help clear your space with convenient hauling and removal services.</p>
              <div className="hero-actions">
                <ButtonLink route="/contact" navigate={navigate}>Get a free quote</ButtonLink>
                <a className="button button-outline-light" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_NUMBER}</a>
              </div>
              <div className="hero-note"><span className="note-mark">*</span> Your junk. Our job. A cleaner space.</div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo"><img src={images.truck} alt="Pickup truck towing a trailer loaded with old lumber" loading="eager" /></div>
              <img className="hero-thumb" src={images.cleanDeck} alt="Clean wooden deck after leaf removal" />
              <div className="hero-badge"><Truck size={20} /><span>Ready to<br /><strong>haul</strong></span></div>
              <Burst />
              <Doodle />
            </div>
          </div>
          <div className="hero-bottom-inner">
            <span>Junk removal</span><span>Hauling services</span><span>Property cleanouts</span>
            <span className="hero-scroll-cue">Scroll to explore <ArrowDownRight size={18} /></span>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="content-width intro-grid">
          <div className="intro-statement"><p className="eyebrow"><span className="eyebrow-line" />Less clutter. More room.</p><h2>Big jobs, small pickups, <span>done right.</span></h2></div>
          <div className="intro-body"><p>When unwanted items start taking over, Lenhart Junk Removal makes the next step simple. Tell us what needs to go, and we’ll talk through the best way to clear it.</p><ButtonLink route="/about" navigate={navigate} variant="dark">Meet Lenhart</ButtonLink></div>
        </div>
      </section>

      <section className="services-preview section-pad section-gray">
        <div className="content-width">
          <div className="services-top"><Burst /><div><SectionHeading eyebrow="What we do" title="The help you need, right when you need it." intro="Straightforward services for homes, properties, and the stuff in between." /><ButtonLink route="/services" navigate={navigate} variant="dark">View all services</ButtonLink></div><img className="services-top-image" src={images.mossRoof} alt="Moss and leaf covered roof before cleanup" loading="lazy" /><Doodle /></div>
          <div className="service-card-grid">
            {services.slice(0, 3).map((service, index) => <ServiceCard key={service.title} service={service} index={index} navigate={navigate} />)}
          </div>
        </div>
      </section>

      <section className="split-feature section-pad">
        <div className="content-width split-feature-grid">
          <div className="feature-image-wrap"><img src={images.cleanDeck} alt="Cleared wooden deck surrounded by fall trees" loading="lazy" /><Burst /><div className="image-stamp"><span>01</span><strong>Clear space.<br />Feel better.</strong></div></div>
          <div className="feature-copy"><p className="eyebrow"><span className="eyebrow-line" />Why Lenhart</p><h2>Removal that feels <span>refreshingly simple.</span></h2><p>There is enough to think about when a home, move, or project needs attention. We focus on making the removal part feel clear, practical, and easy to get moving.</p><ul className="check-list"><li><CircleCheck size={19} />Convenient junk removal</li><li><CircleCheck size={19} />Residential removal solutions</li><li><CircleCheck size={19} />Furniture and appliance handling</li><li><CircleCheck size={19} />Friendly customer service</li></ul><ButtonLink route="/contact" navigate={navigate}>Start with a quote</ButtonLink></div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="content-width">
          <SectionHeading eyebrow="How it works" title="Three steps to a cleaner space." intro="No complicated process. Just tell us what you need and we’ll take it from there." align="center" />
          <div className="process-photo"><img src={images.dropOff} alt="Loaded trailer unloading at a disposal facility" loading="lazy" /></div><div className="process-grid"><ProcessStep number="01" icon={MessageCircle} title="Contact us" text="Tell us what needs to be removed or hauled." /><ProcessStep number="02" icon={BadgeCheck} title="Get your quote" text="Share the details about your items and location." /><ProcessStep number="03" icon={Sparkles} title="Clear your space" text="Arrange the service and enjoy a cleaner property." /></div>
        </div>
      </section>

      <section className="area-banner">
        <div className="content-width area-grid"><div className="area-photo"><img src={images.roofGutter} alt="Rooftop gutter being cleared in a wooded yard" loading="lazy" /><Doodle /></div><div className="area-content"><p className="eyebrow"><span className="eyebrow-line" />Local service, personal attention</p><h2>Serving Lancaster, Ohio<br /><span>& surrounding areas.</span></h2><p>Based in Lancaster, we’re here to help local homes and properties make a little more room.</p><ButtonLink route="/contact" navigate={navigate} variant="light">Request a quote</ButtonLink></div></div>
      </section>
      <FaqSection />
      <CtaBand navigate={navigate} />
    </main>
  );
}

function ServiceCard({ service, index, navigate }: { service: Service; index: number; navigate: (route: Route) => void }) {
  const Icon = service.icon;
  return <article className="service-card"><div className="service-card-image"><img src={service.image} alt={service.title} loading="lazy" /><span className="service-index">0{index + 1}</span></div><div className="service-card-body"><div className="service-icon"><Icon size={20} /></div><p className="service-tag">{service.tag}</p><h3>{service.title}</h3><p>{service.description}</p><button type="button" onClick={() => navigate('/services')} className="text-link">Learn more <ArrowRight size={16} /></button></div></article>;
}

function ProcessStep({ number, icon: Icon, title, text }: { number: string; icon: LucideIcon; title: string; text: string }) {
  return <article className="process-step"><div className="process-number">{number}</div><div className="process-icon"><Icon size={23} /></div><h3>{title}</h3><p>{text}</p></article>;
}

function AboutPage({ navigate }: { navigate: (route: Route) => void }) {
  return <main><PageIntro eyebrow="About Lenhart" title={<>Making junk removal <em>easier.</em></>} intro="A practical, people-first way to clear unwanted items, handle hauling needs, and take back your space." image={images.mossRoof} />
    <section className="section-pad about-story"><div className="content-width about-grid"><div><p className="eyebrow"><span className="eyebrow-line" />Our approach</p><h2>Clear communication. <span>Useful solutions.</span></h2></div><div className="about-copy"><p>Lenhart Junk Removal helps customers clear unwanted items and manage hauling needs around Lancaster, Ohio. Whether you are making room at home, preparing for a move, or dealing with a pile that has been waiting too long, we keep the next step straightforward.</p><p>We believe removal should feel convenient and respectful of your time. Start with a conversation, share what you need handled, and we’ll help you figure out the right service.</p><ButtonLink route="/contact" navigate={navigate}>Talk through your project</ButtonLink></div></div></section>
    <section className="values-section section-pad section-gray"><div className="content-width"><SectionHeading eyebrow="What matters here" title="A better way to get the job moving." intro="The details are simple: show up prepared, communicate clearly, and leave you with less to worry about." align="center" /><div className="values-grid"><ValueCard icon={Clock3} title="Convenient" text="A clear path from first contact to a cleaner property." /><ValueCard icon={House} title="Residential-minded" text="Solutions shaped around real homes, spaces, and schedules." /><ValueCard icon={Hammer} title="Practical" text="Useful help for items and materials that are difficult to handle alone." /></div></div></section>
    <section className="image-quote-section section-pad"><div className="content-width image-quote-grid"><img src={images.clearedGutter} alt="Cleared gutter above a leaf covered yard" loading="lazy" /><div><p className="eyebrow"><span className="eyebrow-line" />Room to breathe</p><h2>Take back the space you’re <span>already paying for.</span></h2><p>Clutter does not need a permanent address. When you are ready to clear it, Lenhart Junk Removal is ready to talk through what comes next.</p><ButtonLink route="/services" navigate={navigate} variant="dark">Explore services</ButtonLink></div></div></section><FaqSection /><CtaBand navigate={navigate} /></main>;
}

function ValueCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return <article className="value-card"><div className="value-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></article>;
}

function PageIntro({ eyebrow, title, intro, image }: { eyebrow: string; title: ReactNode; intro: string; image: string }) {
  return <section className="page-intro"><div className="page-intro-image"><img src={image} alt="Lenhart Junk Removal service scene" /><div className="page-intro-shade" /></div><div className="content-width page-intro-content"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div><div className="page-intro-tab">LJR / 01</div></section>;
}

function ServicesPage({ navigate }: { navigate: (route: Route) => void }) {
  return <main><PageIntro eyebrow="Services" title={<>Clear it out. <em>Move forward.</em></>} intro="From single-item pickups to bigger property cleanups, choose the kind of help that fits your day." image={images.dropOff} /><section className="services-list-section section-pad"><div className="content-width"><div className="service-list-intro"><SectionHeading eyebrow="What we handle" title="Useful help for the heavy stuff." intro="Every project starts with a conversation about what needs to go, where it is, and how we can help." /><a className="inline-phone" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_NUMBER}</a></div><div className="service-detail-list">{services.map((service, index) => <ServiceDetail key={service.title} service={service} index={index} navigate={navigate} />)}</div></div></section><FaqSection /><CtaBand navigate={navigate} /></main>;
}

function ServiceDetail({ service, index, navigate }: { service: Service; index: number; navigate: (route: Route) => void }) {
  const Icon = service.icon;
  return <article className={`service-detail ${index % 2 === 1 ? 'service-detail-reverse' : ''}`}><div className="service-detail-image"><img src={service.image} alt={service.title} loading="lazy" /><span className="service-detail-number">0{index + 1}</span></div><div className="service-detail-copy"><div className="service-icon"><Icon size={21} /></div><p className="eyebrow"><span className="eyebrow-line" />{service.tag}</p><h2>{service.title}</h2><p>{service.description} We’ll talk through the details and help make the next step simple for your home or property.</p><ButtonLink route="/contact" navigate={navigate}>Request a quote</ButtonLink></div></article>;
}

function GalleryPage({ navigate }: { navigate: (route: Route) => void }) {
  const galleryItems = [
    { image: images.truck, label: 'Hauling work', size: 'gallery-large' },
    { image: images.driveway, label: 'Furniture help', size: '' },
    { image: images.cleanDeck, label: 'Property cleanups', size: '' },
    { image: images.leafDeck, label: 'Removal projects', size: '' },
    { image: images.dropOff, label: 'Furniture delivery', size: 'gallery-wide' },
    { image: images.deckWork, label: 'Appliance removal', size: '' },
  ];
  return <main><PageIntro eyebrow="Gallery" title={<>A little more room <em>starts here.</em></>} intro="A look at the kinds of homes, items, and hauling projects Lenhart Junk Removal can help you take on." image={images.mossGutter} /><section className="gallery-section section-pad"><div className="content-width"><div className="gallery-heading"><SectionHeading eyebrow="The work" title="Clear spaces. Fresh starts." intro="Every project is different. The goal is always the same: make the next step feel easier." /><ButtonLink route="/contact" navigate={navigate}>Start your project</ButtonLink></div><div className="gallery-grid">{galleryItems.map((item) => <figure className={`gallery-item ${item.size}`} key={item.label}><img src={item.image} alt={item.label} loading="lazy" /><figcaption><span>{item.label}</span><ArrowUpRightIcon /></figcaption></figure>)}</div></div></section><section className="gallery-note section-pad section-gray"><div className="content-width gallery-note-inner"><div className="note-star"><Star size={25} fill="currentColor" /></div><div><p className="eyebrow"><span className="eyebrow-line" />Have a project in mind?</p><h2>Let’s see what we can <span>clear together.</span></h2></div><ButtonLink route="/contact" navigate={navigate} variant="dark">Request a quote</ButtonLink></div></section><FaqSection /></main>;
}

function ContactPage() {
  const [formMessage, setFormMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '');
    const phone = String(data.get('phone') ?? '');
    const service = String(data.get('service') ?? '');
    const items = String(data.get('items') ?? '');
    const details = String(data.get('details') ?? '');
    const body = `Quote request from ${name}. Phone: ${phone}. Service: ${service}. Items: ${items}. Details: ${details}`;
    setFormMessage('Your quote details are ready to send in your messaging app.');
    window.location.href = `sms:+17402790904?body=${encodeURIComponent(body)}`;
  };

  return <main><PageIntro eyebrow="Contact" title={<>Let’s clear some <em>space.</em></>} intro="Tell us what needs to go, and we’ll help you figure out the next step." image={images.truck} /><section className="contact-section section-pad"><div className="content-width contact-grid"><div className="contact-info"><p className="eyebrow"><span className="eyebrow-line" />Let’s talk</p><h2>Ready when <span>you are.</span></h2><p>For the fastest response, call directly. You can also use the quote form to send the details of your project in a text message.</p><a className="contact-phone" href={PHONE_LINK}><span className="contact-phone-icon"><Phone size={21} /></span><span><small>Call or text</small><strong>{PHONE_NUMBER}</strong></span></a><div className="contact-details"><div><MapPin size={18} /><span><strong>Based in</strong>Lancaster, Ohio</span></div><a href={FACEBOOK_LINK} target="_blank" rel="noopener noreferrer"><Facebook size={18} /><span><strong>Follow along</strong>Facebook page</span></a></div><div className="contact-hours"><Clock3 size={18} /><span>Have a question? Reach out and let’s talk through it.</span></div></div><QuoteForm handleSubmit={handleSubmit} formMessage={formMessage} /></div></section><section className="map-section"><div className="content-width"><div className="map-heading"><div><p className="eyebrow"><span className="eyebrow-line" />Service area</p><h2>Lancaster, Ohio & <span>nearby.</span></h2></div><p>Serving Lancaster and surrounding areas with practical removal and hauling help.</p></div><div className="map-wrap"><iframe title="Map of Lancaster, Ohio" loading="lazy" src="https://www.google.com/maps?q=Lancaster%2C%20Ohio&output=embed" /></div></div></section><FaqSection /></main>;
}

function QuoteForm({ handleSubmit, formMessage }: { handleSubmit: (event: FormEvent<HTMLFormElement>) => void; formMessage: string }) {
  return <form className="quote-form" onSubmit={handleSubmit}><div className="form-heading"><span className="form-kicker">01 / quote request</span><h2>Tell us what you need.</h2><p>We’ll use these details to start the conversation.</p></div><div className="form-row"><label>Full name<input required name="name" type="text" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="(740) 000-0000" /></label></div><div className="form-row"><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Service needed<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.title} key={service.title}>{service.title}</option>)}</select></label></div><label>Type of items to remove<input required name="items" type="text" placeholder="Furniture, appliances, household items..." /></label><div className="form-row"><label>Approximate amount<select name="amount" defaultValue=""><option value="">Select an amount</option><option>One or two items</option><option>A few items</option><option>A full load</option><option>Not sure yet</option></select></label><label>Preferred service date<input name="date" type="date" /></label></div><label>Additional details<textarea name="details" rows={4} placeholder="Tell us a little more about the project..." /></label><button className="button button-red form-submit" type="submit">Request my free quote <ArrowRight size={18} /></button>{formMessage && <p className="form-message" role="status"><Check size={17} />{formMessage}</p>}<p className="form-footnote">Submitting opens a text message addressed to Lenhart Junk Removal so your details can be sent directly.</p></form>;
}

function CtaBand({ navigate }: { navigate: (route: Route) => void }) {
  return <section className="cta-band"><div className="content-width cta-inner"><Burst /><div className="cta-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />Ready when you are</p><h2>Ready to get rid of <em>the junk?</em></h2><div className="cta-actions"><ButtonLink route="/contact" navigate={navigate} variant="light">Get a free quote</ButtonLink><a className="cta-call" href={PHONE_LINK}><Phone size={18} /> {PHONE_NUMBER}</a></div></div><img className="cta-photo" src={images.deckWork} alt="Leaf cleanup in progress on a wooden deck" loading="lazy" /></div></section>;
}

function PrivacyPage() {
  return <main><section className="simple-page section-pad"><div className="content-width simple-page-inner"><p className="eyebrow"><span className="eyebrow-line" />Privacy</p><h1>A straightforward privacy policy.</h1><p className="simple-page-lead">Lenhart Junk Removal respects your privacy. This page explains the basic information practices for this website.</p><div className="policy-copy"><h2>Information you choose to share</h2><p>If you call, text, visit the Facebook page, or submit the quote form, you may choose to share contact details and information about your project. That information is used to respond to your request and discuss services.</p><h2>Website use</h2><p>This website does not require an account and does not ask you to provide sensitive personal information. Standard browser information may be processed by hosting or embedded services to make the website function.</p><h2>Questions</h2><p>If you have questions about privacy or a request you sent, call Lenhart Junk Removal at <a href={PHONE_LINK}>{PHONE_NUMBER}</a>.</p></div></div></section></main>;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handleScroll = (): void => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <button className={`back-to-top ${visible ? 'back-to-top-visible' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowDownRight size={20} className="back-to-top-icon" /></button>;
}

function Footer({ navigate }: { navigate: (route: Route) => void }) {
  return <footer className="site-footer"><div className="content-width footer-grid"><div className="footer-brand"><BrandMark /><p>Practical junk removal and hauling help for Lancaster, Ohio and surrounding areas.</p><a className="footer-phone" href={PHONE_LINK}><Phone size={16} /> {PHONE_NUMBER}</a></div><div><p className="footer-heading">Explore</p><button type="button" onClick={() => navigate('/about')}>About us</button><button type="button" onClick={() => navigate('/services')}>Services</button><button type="button" onClick={() => navigate('/gallery')}>Gallery</button><button type="button" onClick={() => navigate('/contact')}>Contact</button></div><div><p className="footer-heading">Services</p><button type="button" onClick={() => navigate('/services')}>Junk removal</button><button type="button" onClick={() => navigate('/services')}>Hauling services</button><button type="button" onClick={() => navigate('/services')}>Furniture delivery</button><button type="button" onClick={() => navigate('/services')}>Appliance removal</button></div><div><p className="footer-heading">Find us</p><p className="footer-location"><MapPin size={16} />Lancaster, Ohio</p><a className="footer-social" href={FACEBOOK_LINK} target="_blank" rel="noopener noreferrer"><Facebook size={16} />Facebook</a><button className="footer-privacy" type="button" onClick={() => navigate('/privacy')}>Privacy policy <ArrowRight size={14} /></button></div></div><div className="content-width footer-bottom"><span>© {new Date().getFullYear()} Lenhart Junk Removal</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a><span> Lancaster, OH</span></div></footer>;
}

function App() {
  const { route, navigate, transitioning } = useNavigation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 450 : 1300);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = pageMeta[route].title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', pageMeta[route].description);
  }, [route]);

  const renderPage = (): ReactNode => {
    switch (route) {
      case '/about': return <AboutPage navigate={navigate} />;
      case '/services': return <ServicesPage navigate={navigate} />;
      case '/gallery': return <GalleryPage navigate={navigate} />;
      case '/contact': return <ContactPage />;
      case '/privacy': return <PrivacyPage />;
      default: return <HomePage navigate={navigate} />;
    }
  };

  return <div className="app-shell">{loading && <PageLoader />}<Header route={route} navigate={navigate} /><div className={`route-curtain ${transitioning ? 'route-curtain-active' : ''}`} aria-hidden="true"><span /><span /></div><div className="page-view" key={route}>{renderPage()}</div><Footer navigate={navigate} /><BackToTop /></div>;
}

export default App;
