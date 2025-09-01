import React, { useMemo, useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/* ====== Profile ====== */
const ME = {
  name: "Bipin Pandey",
  title: "Data Analyst • SQL | Python | Excel | ETL | Cloud",
  email: "bipinpandey244586@gmail.com",
  github: "https://github.com/Beepeen78",
  linkedin: "https://www.linkedin.com/in/bipin-pandey-613505377/",
  tagline:
    "I turn messy data into reliable dashboards, insights, and automated pipelines.",
  education: [
    "Post Graduate Certificate — Big Data Analytics",
    "Bachelor’s Degree — Computer Science",
  ],
};

const container = { maxWidth: 1100, margin: "0 auto", padding: "0 24px" };
const Tag = ({ children }) => <span className="pill">{children}</span>;

/* ====== Projects ====== */
const PROJECTS = [
  {
    title: "Credit Card Fraud Detection Pipeline",
    img: "/images/fraud-detection.jpg",
    preview: "/images/previews/fraud-preview.jpg",
    fallback: "https://placehold.co/800x500/14b8a6/ffffff?text=Fraud+Pipeline",
    live: "https://card-fraud-detection-pipeline-ewap9jamdwal7twcdgad7i.streamlit.app/",
    code: "https://github.com/Beepeen78/card-fraud-detection-pipeline",
    summary:
      "End-to-end pipeline to score transaction risk in real time. Feature engineering + XGBoost with explainability. Cut false positives by ~18% in tests and reduced manual review time by ~30%.",
  },
  {
    title: "News Summarizer (Pegasus/T5)",
    img: "/images/news-summarizer.jpg",
    preview: "/images/previews/news-preview.jpg",
    fallback: "https://placehold.co/800x500/6366f1/ffffff?text=News+Summarizer",
    live: "https://news-summarizing-project-g2ks35nieplfrzvwpozfzi.streamlit.app",
    code: "https://github.com/Beepeen78/news-summarizing-project",
    summary:
      "Transformer-based summarizer that condenses long articles into crisp briefs with length control. ~85–90% ROUGE-L coverage on sample sets and ~70% reading-time reduction.",
  },
];

/* ====== Experience ====== */
const EXPERIENCE = [
  {
    company: "Multitech Nepal",
    url: "https://multitechnepal.com.np/",
    role: "Backend Developer",
    period: "2023 — Present",
    bullets: [
      "Designed and shipped REST APIs (Python/FastAPI) used by 6+ internal apps; p95 latency < 220 ms.",
      "Built ELT jobs (SQL + Python) to sync CRM/ERP; reduced freshness from 24h to < 1h.",
      "Containerized services and added CI; deployment time cut from ~30m to ~6m.",
      "Implemented RBAC + audit logging; data-access incidents down ~40%.",
    ],
  },
  {
    company: "WebTuned Studio",
    url: "https://webtunedstudio.com.np/",
    role: "Application Developer",
    period: "2021 — 2023",
    bullets: [
      "Built client web apps (React/Streamlit) with payment/email APIs; ~2k MAUs.",
      "Automated weekly reporting (Python + schedulers); ~10 hrs/week saved.",
      "Implemented error tracking & logs; mean time-to-fix reduced 35%.",
      "Ingested CSV/Excel → SQL with validation; manual errors down ~40%.",
    ],
  },
];

/* ---------- Hero (includes quick Skills & ML-in-progress) ---------- */
const Hero = ({ goProjects }) => (
  <section className="slide hero hero--plain" id="home">
    <div style={{ ...container, textAlign: "center" }}>
      <h1 className="h1">Turning raw data into decisions.</h1>

      <p className="lead">{ME.title}</p>
      <p className="muted">{ME.tagline}</p>

      {/* Quick, recruiter-friendly skills */}
      <div className="hero-skills">
        {[
          "SQL (Joins, Windows, Indexes)",
          "Python (Pandas, NumPy)",
          "Excel (Advanced, PowerQuery)",
          "ETL / Data Pipelines",
          "Power BI Dashboards",
          "APIs & JSON",
          "ML (XGBoost, scikit-learn) — working on it",
          "Cloud (AWS/Azure basics)",
        ].map((s) => (
          <span className="pill pill--hero" key={s}>
            {s}
          </span>
        ))}
      </div>

      <div className="btn-row">
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            goProjects();
          }}
          className="btn btn-primary"
        >
          View Projects
        </a>
        <a href={ME.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
          LinkedIn
        </a>
      </div>
    </div>
  </section>
);

/* ---------- Image Modal for preview ---------- */
function ImageModal({ open, src, alt, onClose }) {
  if (!open) return null;
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__backdrop" />
      <div
        className="modal__content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Project preview"
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img className="modal__img" src={src} alt={alt} />
      </div>
    </div>
  );
}

/* ---------- Projects (thumbnail → Live, Preview modal, Code) ---------- */
const Projects = () => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewSrc, setPreviewSrc] = useState("");
  const [previewAlt, setPreviewAlt] = useState("");

  const openPreview = (src, alt) => {
    setPreviewSrc(src);
    setPreviewAlt(alt);
    setPreviewOpen(true);
  };

  const closePreview = () => setPreviewOpen(false);

  return (
    <section className="slide section" id="projects">
      <div style={{ ...container }}>
        <h2 className="h2 center">Featured Projects</h2>

        <Slider
          className="project-slider"
          dots
          arrows
          infinite={false}
          speed={500}
          slidesToShow={1}
          slidesToScroll={1}
          adaptiveHeight={false}
        >
          {PROJECTS.map((p) => (
            <div key={p.title}>
              <article className="card">
                {/* Click the image to open LIVE */}
                <div
                  className="card-media"
                  role="link"
                  tabIndex={0}
                  onClick={() => window.open(p.live, "_blank", "noreferrer")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") window.open(p.live, "_blank", "noreferrer");
                  }}
                  title="Open live project"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    onError={(e) => {
                      e.currentTarget.src = p.fallback;
                    }}
                  />
                </div>

                <div className="card-body">
                  <h3 className="h3">{p.title}</h3>
                  <p className="muted">{p.summary}</p>

                  <div className="btn-row">
                    <button
                      className="btn btn-ghost btn-block"
                      onClick={() => openPreview(p.preview || p.img, p.title)}
                    >
                      Preview
                    </button>
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-block">
                      Live
                    </a>
                    <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-block btn-ghost">
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Slider>
      </div>

      <ImageModal open={previewOpen} src={previewSrc} alt={previewAlt} onClose={closePreview} />
    </section>
  );
};

/* ---------- Experience ---------- */
const Experience = () => (
  <section className="slide section" id="experience">
    <div style={{ ...container }}>
      <h2 className="h2 center">Experience</h2>

      <div className="xp-grid">
        {EXPERIENCE.map((job) => (
          <article key={job.company} className="xp-card">
            <header className="xp-header">
              <div className="xp-title">
                <h3 className="h3">{job.role}</h3>
                <span className="tiny badge">{job.period}</span>
              </div>
              <div className="muted">
                <a className="link" href={job.url} target="_blank" rel="noreferrer">
                  {job.company}
                </a>
              </div>
            </header>

            <ul className="xp-bullets">
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Skills ---------- */
const Skills = () => (
  <section className="slide section" id="skills">
    <div style={{ ...container }}>
      <h2 className="h2">Skills</h2>

      <h3 className="h4">Core</h3>
      <div className="tags mb">
        {[
          "SQL (Joins, Window Functions, Indexing)",
          "Python (Pandas, NumPy)",
          "Excel (Advanced, PowerQuery)",
          "Data Cleaning & QA",
          "EDA & Cohorts",
          "Dashboards (Power BI)",
          "ETL / Pipelines",
          "Git",
        ].map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>

      <h3 className="h4">ML / DS</h3>
      <div className="tags mb">
        {[
          "scikit-learn, XGBoost",
          "Feature Engineering",
          "Model Tuning & CV",
          "Explainability",
          "NLP (Transformers, T5/Pegasus)",
          "APIs & JSON",
        ].map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>

      <h3 className="h4">Cloud</h3>
      <div className="tags">
        {[
          "AWS (S3, Lambda, CloudWatch)",
          "Azure (Storage, Functions)",
          "Docker (basics)",
          "Airflow/dbt (basics)",
        ].map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- About (center-aligned like others) ---------- */
const About = () => (
  <section className="slide section" id="about">
    <div style={{ ...container, maxWidth: 900 }} className="about-wrap">
      <h2 className="h2">About</h2>
      <p className="muted">
        {ME.tagline} I enjoy partnering with stakeholders, translating requirements into metrics,
        and shipping tools that save hours of manual effort.
      </p>

      <h3 className="h4">Education</h3>
      <ul className="muted">
        {ME.education.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- Contact ---------- */
const Contact = () => (
  <section className="slide section" id="contact">
    <div style={{ ...container, textAlign: "center" }}>
      <h2 className="h2">Let’s collaborate</h2>
      <p className="muted">
        Email: {ME.email} • GitHub:{" "}
        <a href={ME.github} className="link" target="_blank" rel="noreferrer">
          {ME.github.replace("https://", "")}
        </a>{" "}
        • LinkedIn:{" "}
        <a href={ME.linkedin} className="link" target="_blank" rel="noreferrer">
          bipin-pandey-613505377
        </a>
      </p>
      <p className="tiny">© {new Date().getFullYear()} {ME.name}. Built with React + react-slick.</p>
    </div>
  </section>
);

/* ---------- Main ---------- */
export default function App() {
  const sliderRef = useRef(null);

  const settings = useMemo(
    () => ({
      dots: true,
      arrows: true,
      infinite: false,
      speed: 600,
      slidesToShow: 1,
      slidesToScroll: 1,
      vertical: true,
      verticalSwiping: true,
      accessibility: true,
      adaptiveHeight: false,
      appendDots: (dots) => <ul className="dots-vertical">{dots}</ul>,
      customPaging: () => <div className="dot" />,
    }),
    []
  );

  useEffect(() => {
    const el = document.querySelector(".fullpage-slider");
    if (!el) return;
    let ticking = false;
    const onWheel = (e) => {
      if (ticking) return;
      ticking = true;
      setTimeout(() => (ticking = false), 450);
      if (e.deltaY > 0) sliderRef.current?.slickNext();
      else sliderRef.current?.slickPrev();
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const goTo = (i) => sliderRef.current?.slickGoTo(i);

  return (
    <div className="app">
      <nav className="nav">
        <strong>{ME.name}</strong>
        <ul className="nav-list">
          {["Home", "Projects", "Experience", "Skills", "About", "Contact"].map((x, i) => (
            <li key={x}>
              <a
                href={`#${x.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(i);
                }}
              >
                {x}
              </a>
            </li>
          ))}
          <li><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
      </nav>

      <div className="fullpage-slider">
        <Slider ref={sliderRef} {...settings}>
          <Hero goProjects={() => goTo(1)} />
          <Projects />
          <Experience />
          <Skills />
          <About />
          <Contact />
        </Slider>
      </div>
    </div>
  );
}
