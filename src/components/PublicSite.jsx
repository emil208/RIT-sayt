import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import config from "../data/siteConfig";
import { chunk, mergeContent, normalizePoints, pick } from "../utils/siteHelpers";
import EduIcon from "./EduIcon";

const routes = [
  "/",
  "/haqqimizda",
  "/rehberlik-heyet",
  "/terefdaslar",
  "/tedris/ixtisaslar",
  "/tedris/planlar",
  "/tedris/proqramlar",
  "/ugurlu-telebeler",
  "/xeberler",
  "/elaqe",
];

function getRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash === "/") return "/";
  const path = hash.startsWith("/") ? hash : `/${hash}`;
  return routes.includes(path) ? path : "/404";
}

function Paragraphs({ value, language, className = "muted" }) {
  return String(pick(value, language))
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part, index) => (
      <p className={className} key={`${part}-${index}`}>
        {part}
      </p>
    ));
}

function readStoredJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStoredJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage write failures and keep rendering live data.
  }
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.47h-1.25c-1.24 0-1.63.77-1.63 1.56v1.9h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" fill="none" />
      <circle cx="12" cy="12" r="4" fill="none" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FlagAz() {
  return (
    <svg className="flag-icon" viewBox="0 0 48 32" aria-hidden="true">
      <path fill="#00b5e2" d="M0 0h48v10.67H0z" />
      <path fill="#ef3340" d="M0 10.67h48v10.66H0z" />
      <path fill="#509e2f" d="M0 21.33h48V32H0z" />
      <circle cx="22.2" cy="16" r="6.1" fill="#fff" />
      <circle cx="24.4" cy="16" r="5.1" fill="#ef3340" />
      <path fill="#fff" d="m31.8 12.4.8 2.3h2.4l-2 1.4.8 2.3-2-1.4-2 1.4.8-2.3-2-1.4h2.4z" />
    </svg>
  );
}

function FlagEn() {
  return (
    <svg className="flag-icon" viewBox="0 0 48 32" aria-hidden="true">
      <path fill="#012169" d="M0 0h48v32H0z" />
      <path stroke="#fff" strokeWidth="7" d="m0 0 48 32M48 0 0 32" />
      <path stroke="#c8102e" strokeWidth="4" d="m0 0 48 32M48 0 0 32" />
      <path stroke="#fff" strokeWidth="11" d="M24 0v32M0 16h48" />
      <path stroke="#c8102e" strokeWidth="6" d="M24 0v32M0 16h48" />
    </svg>
  );
}

export default function PublicSite() {
  const { dictionary, storage, defaultContent, defaultImages, siteData } = config;
  const [bootState] = useState(() => {
    const cachedImages = readStoredJson(storage.cachedImages);
    const cachedContent = readStoredJson(storage.cachedContent);
    const cachedData = readStoredJson(storage.cachedData);

    return {
      hasCache: Boolean(cachedImages || cachedContent || cachedData),
      images: cachedImages ? { ...defaultImages, ...cachedImages } : { ...defaultImages },
      content: mergeContent(defaultContent, cachedContent || {}),
      data: cachedData ? { ...siteData, ...cachedData } : { ...siteData },
    };
  });
  const [language, setLanguage] = useState(() => localStorage.getItem(storage.language) === "en" ? "en" : "az");
  const [path, setPath] = useState(getRoute);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState("");
  const [siteReady, setSiteReady] = useState(bootState.hasCache);
  const [managedImages, setManagedImages] = useState(bootState.images);
  const [managedContent, setManagedContent] = useState(bootState.content);
  const [managedData, setManagedData] = useState(bootState.data);
  const mainRef = useRef(null);

  const t = useCallback((key) => dictionary[language]?.[key] ?? dictionary.az[key] ?? key, [dictionary, language]);
  const getImage = useCallback((key) => managedImages[key] || defaultImages[key] || key, [defaultImages, managedImages]);
  const getContent = useCallback((key) => managedContent[key] || defaultContent[key], [defaultContent, managedContent]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(storage.language, language);
  }, [language, storage.language]);

  useEffect(() => {
    const onHashChange = () => {
      setPath(getRoute());
      setMenuOpen(false);
      setExpandedMenu("");
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    let isMounted = true;
    let unsubscribers = [];

    import("../services/firestore").then(async ({ db, doc, getDoc, onSnapshot }) => {
      if (!isMounted) return;

      try {
        const [imagesSnapshot, contentSnapshot, dataSnapshot] = await Promise.all([
          getDoc(doc(db, "siteData", "managedImages")),
          getDoc(doc(db, "siteData", "managedContent")),
          getDoc(doc(db, "siteData", "managedData")),
        ]);

        if (!isMounted) return;

        const nextImages = imagesSnapshot.exists() ? { ...defaultImages, ...imagesSnapshot.data() } : { ...defaultImages };
        const nextContent = contentSnapshot.exists() ? mergeContent(defaultContent, contentSnapshot.data()) : mergeContent(defaultContent, {});
        const nextData = dataSnapshot.exists() ? { ...siteData, ...dataSnapshot.data() } : { ...siteData };

        setManagedImages(nextImages);
        setManagedContent(nextContent);
        setManagedData(nextData);
        writeStoredJson(storage.cachedImages, nextImages);
        writeStoredJson(storage.cachedContent, nextContent);
        writeStoredJson(storage.cachedData, nextData);
      } catch {
        // Fall back to cached or default content when Firestore is unavailable.
      } finally {
        if (isMounted) setSiteReady(true);
      }

      unsubscribers = [
        onSnapshot(doc(db, "siteData", "managedImages"), (snapshot) => {
          const nextImages = snapshot.exists() ? { ...defaultImages, ...snapshot.data() } : { ...defaultImages };
          setManagedImages(nextImages);
          writeStoredJson(storage.cachedImages, nextImages);
        }),
        onSnapshot(doc(db, "siteData", "managedContent"), (snapshot) => {
          const nextContent = snapshot.exists() ? mergeContent(defaultContent, snapshot.data()) : mergeContent(defaultContent, {});
          setManagedContent(nextContent);
          writeStoredJson(storage.cachedContent, nextContent);
        }),
        onSnapshot(doc(db, "siteData", "managedData"), (snapshot) => {
          const nextData = snapshot.exists() ? { ...siteData, ...snapshot.data() } : { ...siteData };
          setManagedData(nextData);
          writeStoredJson(storage.cachedData, nextData);
        }),
      ];
    }).catch(() => {
      if (isMounted) setSiteReady(true);
    });

    return () => {
      isMounted = false;
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [defaultContent, defaultImages, siteData, storage.cachedContent, storage.cachedData, storage.cachedImages]);

  useEffect(() => {
    document.body.classList.toggle("is-locked", menuOpen);
    return () => document.body.classList.remove("is-locked");
  }, [menuOpen]);

  useEffect(() => {
    if (!siteReady) {
      document.title = t("loadingSite");
      return;
    }

    const title = path === "/404" ? t("notFoundTitle") : `${pick(getContent(path).title, language)} | ${t("siteName")}`;
    document.title = title;
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [getContent, language, path, siteReady, t]);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    reveals.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [path, managedData, managedImages, managedContent]);

  const context = useMemo(() => ({
    language,
    t,
    getImage,
    getContent,
    managedData,
  }), [getContent, getImage, language, managedData, t]);

  return (
    <>
      <a className="skip-link" href="#app">{t("skip")}</a>
      <Topbar language={language} setLanguage={setLanguage} t={t} />
      <Header
        currentPath={path}
        expandedMenu={expandedMenu}
        language={language}
        menuOpen={menuOpen}
        setExpandedMenu={setExpandedMenu}
        setMenuOpen={setMenuOpen}
        t={t}
      />
      <main id="app" ref={mainRef} tabIndex="-1" aria-live="polite">
        {siteReady ? (
          <div className="route-shell">
            {path === "/404" ? <NotFound t={t} /> : <RouteView path={path} context={context} />}
          </div>
        ) : (
          <SiteLoader label={t("loadingSite")} />
        )}
      </main>
      <Footer t={t} />
    </>
  );
}

function Topbar({ language, setLanguage, t }) {
  const languageButtons = [
    { key: "az", icon: <FlagAz />, label: t("languageAz") },
    { key: "en", icon: <FlagEn />, label: t("languageEn") },
  ];

  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <p>{t("address")}</p>
        <div className="topbar-links">
          <a href="tel:+994125674902">(012) 56 749 02</a>
          <a href="mailto:rabite@vet.edu.az">rabite@vet.edu.az</a>
          <a className="social-link" href={config.facebookUrl} target="_blank" rel="noopener" aria-label={t("facebookPage")}>
            <FacebookIcon />
            <span>Facebook</span>
          </a>
          <a className="social-link" href={config.instagramUrl} target="_blank" rel="noopener" aria-label={t("instagramPage")}>
            <InstagramIcon />
            <span>{t("instagramPage")}</span>
          </a>
          <div className="language-switcher" aria-label="Language">
            {languageButtons.map((item) => (
              <button
                className={item.key === language ? "is-active" : ""}
                key={item.key}
                type="button"
                aria-label={item.label}
                title={item.label}
                aria-pressed={item.key === language}
                onClick={() => setLanguage(item.key)}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ currentPath, expandedMenu, menuOpen, setExpandedMenu, setMenuOpen, t }) {
  const navGroups = [
    {
      label: t("about"),
      key: "about",
      items: [
        ["/haqqimizda", t("centerAbout")],
        ["/rehberlik-heyet", t("team")],
        ["/terefdaslar", t("partners")],
      ],
    },
    {
      label: t("education"),
      key: "education",
      items: [
        ["/tedris/ixtisaslar", t("specialties")],
        ["/tedris/planlar", t("studyPlans")],
        ["/tedris/proqramlar", t("programs")],
      ],
    },
  ];

  return (
    <header className={`site-header ${menuOpen ? "is-open" : ""}`} id="siteHeader">
      <div className="container nav-row">
        <a className="brand" href="#/" aria-label={t("home")}>
          <img src="assets/rit-logo.svg" alt={t("logoAlt")} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
        </button>
        <nav className="primary-nav" aria-label={t("home")}>
          <ul id="mainNav">
            <li><NavLink href="/" currentPath={currentPath}>{t("home")}</NavLink></li>
            {navGroups.map((group) => (
              <li className={`has-menu ${expandedMenu === group.key ? "is-expanded" : ""}`} key={group.key}>
                <button
                  type="button"
                  aria-expanded={expandedMenu === group.key}
                  onClick={() => setExpandedMenu((value) => value === group.key ? "" : group.key)}
                >
                  <span>{group.label}</span>
                  <span className="chevron" />
                </button>
                <ul className="dropdown">
                  {group.items.map(([href, label]) => (
                    <li key={href}><NavLink href={href} currentPath={currentPath}>{label}</NavLink></li>
                  ))}
                </ul>
              </li>
            ))}
            <li><NavLink href="/ugurlu-telebeler" currentPath={currentPath}>{t("successfulStudents")}</NavLink></li>
            <li><NavLink href="/xeberler" currentPath={currentPath}>{t("news")}</NavLink></li>
            <li><NavLink href="/elaqe" currentPath={currentPath}>{t("contact")}</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ children, currentPath, href }) {
  return <a className={currentPath === href ? "is-active" : ""} href={`#${href}`} data-route={href}>{children}</a>;
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <section className="footer-brand">
          <img src="assets/rit-logo.svg" alt={t("logoAlt")} />
          <h2>{t("siteName")}</h2>
          <p>{t("footerAbout")}</p>
          <a className="footer-social" href={config.facebookUrl} target="_blank" rel="noopener">
            <FacebookIcon />
            <span>{t("facebookPage")}</span>
          </a>
          <a className="footer-social" href={config.instagramUrl} target="_blank" rel="noopener">
            <InstagramIcon />
            <span>Instagram</span>
          </a>
        </section>
        <FooterLinks title={t("sections")} links={[["/haqqimizda", t("about")], ["/rehberlik-heyet", t("team")], ["/terefdaslar", t("partners")], ["/ugurlu-telebeler", t("successfulStudents")]]} />
        <FooterLinks title={t("footerEducation")} links={[["/tedris/ixtisaslar", t("specialties")], ["/tedris/planlar", t("studyPlans")], ["/tedris/proqramlar", t("programs")]]} />
        <section className="mt-[70px]">
          <h3>{t("contact")}</h3>
          <ul>
            <li><a href="tel:+994125674902">(012) 56 749 02</a></li>
            <li><a href="mailto:rabite@vet.edu.az">rabite@vet.edu.az</a></li>
            <li><a href="#/elaqe">{t("campusMaps")}</a></li>
          </ul>
        </section>
      </div>
      <div className="container footer-bottom">
        <p>&copy; <span>{new Date().getFullYear()}</span> <span>{t("logoAlt")}</span>. <span>{t("allRights")}</span></p>
        <a href={config.portalUrl} target="_blank" rel="noopener">{t("admissionPortal")}</a>
      </div>
    </footer>
  );
}

function FooterLinks({ links, title }) {
  return (
    <section className="mt-[70px]">
      <h3>{title}</h3>
      <ul>
        {links.map(([href, label]) => <li key={href}><a href={`#${href}`}>{label}</a></li>)}
      </ul>
    </section>
  );
}

function RouteView({ context, path }) {
  const props = { ...context, path };
  const routeComponents = {
    "/": Home,
    "/haqqimizda": About,
    "/rehberlik-heyet": Team,
    "/terefdaslar": Partners,
    "/tedris/ixtisaslar": Specialties,
    "/tedris/planlar": Plans,
    "/tedris/proqramlar": Programs,
    "/ugurlu-telebeler": SuccessfulStudentsPage,
    "/xeberler": NewsPage,
    "/elaqe": Contact,
  };
  const Component = routeComponents[path] || Home;
  return <Component {...props} />;
}

function SiteLoader({ label }) {
  return (
    <section className="page-loader" aria-live="polite" aria-busy="true">
      <div className="page-loader-mark" />
      <p>{label}</p>
    </section>
  );
}

function PageHero({ getContent, getImage, language, path, t }) {
  const route = getContent(path);
  return (
    <section className="page-hero">
      <img src={getImage(route.imageKey)} alt="" />
      <div className="container">
        <ol className="breadcrumb">
          <li><a href="#/">{t("home")}</a></li>
          <li>{pick(route.title, language)}</li>
        </ol>
        <h1>{pick(route.title, language)}</h1>
        <p>{pick(route.lead, language)}</p>
      </div>
    </section>
  );
}

function Home({ getContent, getImage, language, managedData, t }) {
  const content = getContent("/");
  return (
    <>
      <section className="hero">
        <picture className="hero-media">
          <img src={getImage(content.imageKey)} alt={t("logoAlt")} />
        </picture>
        <div className="container hero-content">
          <p className="eyebrow">{language === "az" ? "Bakı Dövlət Peşə Təhsili Mərkəzi" : "Baku State Vocational Education Center"}</p>
          <h1>{pick(content.title, language)}</h1>
          <p className="hero-lead">{pick(content.lead, language)}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={config.portalUrl} target="_blank" rel="noopener"><EduIcon name="portal" /> {t("admissionPortal")}</a>
            <a className="button button-outline" href="#/tedris/ixtisaslar"><EduIcon name="school" /> {t("viewSpecialties")}</a>
          </div>
        </div>
      </section>
      <div className="container hero-stats">
        {managedData.stats.map((item) => (
          <article className="stat-card reveal" key={item.number}>
            <strong>{item.number}</strong>
            <span>{pick(item.label, language)}</span>
          </article>
        ))}
      </div>
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("homeAboutEyebrow")}</p>
            <h2>{t("homeAboutTitle")}</h2>
            <Paragraphs value={content.body} language={language} />
            <ul className="badge-row">
              {t("homeBadges").map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <figure className="feature-media reveal">
            <img src={getImage("training")} alt={t("homeAboutTitle")} />
          </figure>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow={t("modelEyebrow")} title={t("modelTitle")} lead={t("modelLead")}>
            <a className="button button-dark" href="#/tedris/ixtisaslar"><EduIcon name="book" /> {t("educationSection")}</a>
          </SectionHead>
          <InfoGrid items={managedData.homeCards} language={language} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t("socialMedia")} title={t("latestNews")} lead={t("latestNewsLead")}>
            <a className="button button-teal" href={config.facebookUrl} target="_blank" rel="noopener"><EduIcon name="people" /> {t("facebookPage")}</a>
          </SectionHead>
          <NewsGrid items={managedData.news} getImage={getImage} language={language} t={t} />
        </div>
      </section>
    </>
  );
}

function About(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/haqqimizda");
  return (
    <>
      <PageHero {...props} path="/haqqimizda" />
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <h2>{language === "az" ? "Mərkəzin missiyası" : "Center mission"}</h2>
            <Paragraphs value={content.body} language={language} />
            <div className="inline-actions">
              <a className="button button-dark" href="#/rehberlik-heyet"><EduIcon name="people" /> {t("team")}</a>
              <a className="button button-teal" href="#/terefdaslar"><EduIcon name="briefcase" /> {t("partners")}</a>
            </div>
          </div>
          <figure className="feature-media reveal">
            <img src={getImage(content.imageKey)} alt={pick(content.title, language)} />
          </figure>
        </div>
      </section>
      <section className="section alt"><div className="container info-grid"><InfoGrid items={managedData.aboutCards} language={language} plain /></div></section>
    </>
  );
}

function Team(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/rehberlik-heyet");
  const [activeMember, setActiveMember] = useState(null);
  const staffGroups = managedData.staffGroups || [];

  useEffect(() => {
    if (!activeMember) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveMember(null);
    };

    document.body.classList.add("is-locked");
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeMember]);

  return (
    <>
      <PageHero {...props} path="/rehberlik-heyet" />
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-title">
              <h2>{t("staffTitle")}</h2>
              <Paragraphs value={content.body} language={language} className="" />
              <p className="muted">{t("staffGroupedLead")}</p>
            </div>
          </div>
          <div className="staff-groups">
            {staffGroups.map((group) => (
              <section className="staff-group reveal" key={pick(group.title, language)}>
                <div className="staff-group-head">
                  <div>
                    <h3>{pick(group.title, language)}</h3>
                    <p className="muted">{pick(group.lead, language)}</p>
                  </div>
                  <span className="tag">{group.members.length}</span>
                </div>
                <div className="staff-grid">
                  {group.members.map((member) => (
                    <article className="staff-card" key={member.name}>
                      <img src={getImage(member.image)} alt={member.name} />
                      <div className="staff-card-body">
                        <span className="tag">{pick(member.specialty, language)}</span>
                        <h4>{member.name}</h4>
                        <p className="muted">{pick(member.role, language)}</p>
                        <button
                          className="more-link staff-more"
                          type="button"
                          onClick={() => setActiveMember({ ...member, groupTitle: group.title })}
                        >
                          {t("more")}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      {activeMember ? (
        <StaffModal
          getImage={getImage}
          language={language}
          member={activeMember}
          onClose={() => setActiveMember(null)}
          t={t}
        />
      ) : null}
    </>
  );
}

function StaffModal({ getImage, language, member, onClose, t }) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="staff-modal" role="dialog" aria-modal="true" aria-labelledby="staff-modal-title">
        <button className="modal-close" type="button" aria-label={t("close")} onClick={onClose}>x</button>
        <div className="staff-modal-media">
          <img src={getImage(member.image)} alt={member.name} />
        </div>
        <div className="staff-modal-body">
          <span className="tag">{pick(member.groupTitle, language)}</span>
          <h2 id="staff-modal-title">{member.name}</h2>
          <p className="staff-modal-role">{pick(member.role, language)}</p>
          <p className="muted">{pick(member.specialty, language)}</p>
          <h3>{t("details")}</h3>
          <dl className="staff-details">
            {member.details.map((item, index) => (
              <div key={`${pick(item.label, language)}-${index}`}>
                <dt>{pick(item.label, language)}</dt>
                <dd>{pick(item.value, language)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </div>
  );
}

function Partners(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/terefdaslar");
  return (
    <>
      <PageHero {...props} path="/terefdaslar" />
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-title">
              <h2>{t("partnerTitle")}</h2>
              <Paragraphs value={content.body} language={language} className="" />
            </div>
          </div>
          <div className="partner-grid">
            {managedData.partners.map((partner) => (
              <article className="partner-card reveal" key={partner.title}>
                <img src={getImage(partner.image)} alt={partner.title} />
                <div>
                  <span className={`tag ${partner.tagClass || ""}`}>{pick(partner.tag, language)}</span>
                  <h3>{partner.title}</h3>
                  <p className="muted">{pick(partner.body, language)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Specialties(props) {
  const { getContent, language, managedData, t } = props;
  const content = getContent("/tedris/ixtisaslar");
  const headings = language === "az"
    ? ["Yüksək texniki peşə", "Texniki peşə", "İlk peşə istiqamətləri"]
    : ["Higher technical vocation", "Technical vocation", "Initial vocational directions"];
  return (
    <>
      <PageHero {...props} path="/tedris/ixtisaslar" />
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-title">
              <h2>{t("specialtyTitle")}</h2>
              <Paragraphs value={content.body} language={language} className="" />
            </div>
            <a className="button button-teal" href={config.portalUrl} target="_blank" rel="noopener"><EduIcon name="portal" /> {t("admissionPortal")}</a>
          </div>
          <div className="program-grid">
            {chunk(managedData.specialties, 5).map((items, index) => (
              <article className="program-card reveal" key={headings[index]}>
                <h3>{headings[index] || t("specialties")}</h3>
                <ul>{items.map((item) => <li key={pick(item, language)}>{pick(item, language)}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Plans(props) {
  const { getContent, language, managedData } = props;
  const content = getContent("/tedris/planlar");
  return (
    <>
      <PageHero {...props} path="/tedris/planlar" />
      <section className="section">
        <div className="container section-intro reveal"><Paragraphs value={content.body} language={language} /></div>
        <div className="container program-grid">
          {managedData.planCards.map((card) => <NoticeCard card={card} key={pick(card.title, language)} language={language} />)}
        </div>
      </section>
    </>
  );
}

function Programs(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/tedris/proqramlar");
  const badges = language === "az" ? ["Nəzəri bilik", "Laboratoriya işi", "İstehsalat təcrübəsi", "Karyera hazırlığı"] : ["Theory", "Lab work", "Workplace practice", "Career readiness"];
  return (
    <>
      <PageHero {...props} path="/tedris/proqramlar" />
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <h2>{t("programStructure")}</h2>
            <Paragraphs value={content.body} language={language} />
            <ul className="badge-row">{badges.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <figure className="feature-media reveal">
            <img src={getImage(content.imageKey)} alt={t("programStructure")} />
          </figure>
        </div>
      </section>
      <section className="section alt"><div className="container info-grid"><InfoGrid items={managedData.programCards} language={language} plain /></div></section>
    </>
  );
}

function SuccessfulStudentsPage(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/ugurlu-telebeler");

  return (
    <>
      <PageHero {...props} path="/ugurlu-telebeler" />
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-title">
              <p className="eyebrow">{t("successfulStudents")}</p>
              <h2>{t("successfulStudentsTitle")}</h2>
              <p>{t("successfulStudentsLead")}</p>
              <Paragraphs value={content.body} language={language} className="muted" />
            </div>
          </div>
          <NewsGrid items={managedData.successfulStudents || []} getImage={getImage} language={language} t={t} />
        </div>
      </section>
    </>
  );
}

function NewsPage(props) {
  const { getContent, getImage, language, managedData, t } = props;
  const content = getContent("/xeberler");
  return (
    <>
      <PageHero {...props} path="/xeberler" />
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-title">
              <h2>{language === "az" ? "Sosial media və mərkəz xəbərləri" : "Social media and center news"}</h2>
              <Paragraphs value={content.body} language={language} className="" />
            </div>
            <a className="button button-teal" href={config.facebookUrl} target="_blank" rel="noopener"><EduIcon name="people" /> {t("viewOnFacebook")}</a>
          </div>
          <NewsGrid items={managedData.news} getImage={getImage} language={language} t={t} />
        </div>
      </section>
    </>
  );
}

function Contact(props) {
  const { getContent, language, managedData, t } = props;
  const content = getContent("/elaqe");
  return (
    <>
      <PageHero {...props} path="/elaqe" />
      <section className="section">
        <div className="container contact-layout">
          <article className="contact-card reveal">
            <span className="card-icon"><EduIcon name="map" /></span>
            <h2>{t("contactInfo")}</h2>
            <Paragraphs value={content.body} language={language} />
            <ul className="contact-list">
              {managedData.contactItems.map((item) => (
                <li key={pick(item.label, language)}>
                  <strong>{pick(item.label, language)}</strong>
                  {item.url ? <a href={item.url} target={item.url.startsWith("http") ? "_blank" : undefined} rel={item.url.startsWith("http") ? "noopener" : undefined}>{pick(item.value, language)}</a> : pick(item.value, language)}
                </li>
              ))}
            </ul>
          </article>
          <div className="map-grid reveal">
            {managedData.contactMaps.map((item) => (
              <article className="map-card" key={pick(item.title, language)}>
                <iframe title={pick(item.title, language)} loading="lazy" src={item.url} />
                <div>
                  <h3>{pick(item.title, language)}</h3>
                  <p className="muted">{pick(item.body, language)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({ children, eyebrow, lead, title }) {
  return (
    <div className="section-head reveal">
      <div className="section-title">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{lead}</p>
      </div>
      {children}
    </div>
  );
}

function InfoGrid({ items, language, plain = false }) {
  const cards = items.map((item) => (
    <article className="info-card reveal" key={pick(item.title, language)}>
      <span className={`card-icon ${item.tagClass || ""}`}><EduIcon name={item.icon} /></span>
      <h3>{pick(item.title, language)}</h3>
      <p className="muted">{pick(item.body, language)}</p>
    </article>
  ));
  return plain ? cards : <div className="info-grid">{cards}</div>;
}

function NoticeCard({ card, language }) {
  return (
    <article className="notice-card reveal">
      <span className={`card-icon ${card.tagClass || ""}`}><EduIcon name={card.icon} /></span>
      <h3>{pick(card.title, language)}</h3>
      <p className="muted">{pick(card.body, language)}</p>
      <ul>{normalizePoints(card.points, language).map((point) => <li key={point}>{point}</li>)}</ul>
    </article>
  );
}

function NewsGrid({ getImage, items, language, t }) {
  return (
    <div className="news-grid">
      {items.map((item) => (
        <article className="news-card reveal" key={pick(item.title, language)}>
          <img src={getImage(item.image)} alt={pick(item.title, language)} />
          <div>
            <span className={`tag ${item.tagClass || ""}`}>{pick(item.tag, language)}</span>
            <h3>{pick(item.title, language)}</h3>
            <p className="muted">{pick(item.body, language)}</p>
            {item.url ? <a className="more-link" href={item.url} target="_blank" rel="noopener">{t("more")}</a> : null}
          </div>
        </article>
      ))}
    </div>
  );
}

function NotFound({ t }) {
  return (
    <section className="route-empty">
      <div className="container">
        <h1>{t("notFoundTitle")}</h1>
        <p>{t("notFoundText")}</p>
        <a className="button button-dark" href="#/">{t("backHome")}</a>
      </div>
    </section>
  );
}

