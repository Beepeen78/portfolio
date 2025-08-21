// src/App.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/* ===========  Profile  =========== */
const ME = {
  name: "Bipin Pandey",
  title: "Data Analyst • SQL | Python | Excel | Pipelines | Cloud",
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

/* ===========  Hero slides — now using your /public images  =========== */
const HERO_SLIDES = [
  {
    title: "Build • Automate • Analyze",
    subtitle:
      "SQL models, Python ETL and cloud-ready pipelines that ship insights fast.",
    image: "/data-banner1.jpg.jpg", // from public/
    ctaText: "See Projects",
    ctaHref: "#projects",
  },
  {
    title: "From Raw Data to Decisions",
    subtitle:
      "Clean transformations, dependable metrics, and polished visuals teams trust.",
    image: "/data-banner2.jpg.jpg", // from public/
    ctaText: "View Skills",
    ctaHref: "#skills",
  },
  {
    title: "Cloud-Friendly Analytics",
    subtitle:
      "Pipelines designed for scale with modern tooling and simple ops.",
    image: "/news-summarizer.jpg.webp", // visually distinct third slide
    ctaText: "Contact",
    ctaHref: "#contact",
  },
];

/* ===========  Projects — card logos switched to your images  =========== */
const PROJECTS = [
  {
    title: "Credit Card Fraud Detection Pipeline",
    img: "/fraud-detection.jpg.jpg", // from public/
    desc:
      "End-to-end ML pipeline for fraud risk scoring with feature engineering, model tuning and explainability.",
    code: "https://github.com/Beepeen78/card-fraud-detection-pipeline",
    live:
      "https://card-fraud-detection-pipeline-ewap9jamdwal7twcdgad7i.streamlit.app/",
    tags: ["Python", "XGBoost", "Pandas", "ML", "Streamlit"],
  },
  {
    title: "News Summarizing Project (Pegasus/T5)",
    img: "/news-summarizer.jpg.webp", // from public/
    desc:
      "Transformer-based NLP app that condenses long articles into crisp summaries with length control.",
    code: "https://github.com/Beepeen78/news-summarizing-project",
    live:
      "https://news-summarizing-project-g2ks35nieplfrzvwpozfzi.streamlit.app",
    tags: ["Python", "Transformers", "NLP", "Streamlit"],
  },
];

/* ===========  Small UI helpers  =========== */
const container = { maxWidth: 1200, margin: "0 auto", padding: "0 24px" };
const tagStyle = {
  padding: "6px 10px",
  borderRadius: 999,
  border: "1px solid #2a2a2a",
  fontSize: 12,
  color: "#dcdcdc",
};
const button = (bg = "white", color = "black") => ({
  background: bg,
  color,
  textDecoration: "none",
  padding: "12px 18px",
  borderRadius: 12,
  fontWeight: 700,
  display: "inline-block",
});

/* ===========  App  =========== */
export default function App() {
  const heroSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
  };

  const projectsSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4500,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1100, settings: { slidesToShow: 2 } },
      { breakpoint: 700, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div
      style={{
        fontFamily: "system-ui, Segoe UI, Arial, sans-serif",
        color: "white",
        background:
          "radial-gradient(1200px 600px at 10% -10%, #111 0%, #0b0b0b 45%, #090909 100%)",
      }}
    >
      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          inset: "0 auto auto 0",
          width: "100%",
          zIndex: 50,
          backdropFilter: "blur(8px)",
          background: "rgba(0,0,0,0.55)",
          borderBottom: "1px solid #1f1f1f",
        }}
      >
        <div
          style={{
            ...container,
            display: "flex",
            height: 64,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#home"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 800,
              fontSize: 20,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            {/* small logo using vite.svg to give a subtle icon */}
            <img
              src="/vite.svg"
              alt="logo"
              width={22}
              height={22}
              style={{ display: "block", filter: "grayscale(1) brightness(1.1)" }}
            />
            {ME.name}
          </a>
          <ul
            style={{
              display: "flex",
              gap: 20,
              listStyle: "none",
              margin: 0,
              padding: 0,
              alignItems: "center",
              fontWeight: 500,
            }}
          >
            <li>
              <a
                href={ME.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ color: "white", textDecoration: "none" }}
              >
                LinkedIn
              </a>
            </li>
            {["Home", "Projects", "Skills", "About", "Contact"].map((x) => (
              <li key={x}>
                <a
                  href={`#${x.toLowerCase()}`}
                  style={{ color: "white", textDecoration: "none" }}
                >
                  {x}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ paddingTop: 64 }}>
        <div style={{ position: "relative" }}>
          <Slider {...heroSettings}>
            {HERO_SLIDES.map((s, i) => (
              <div key={i}>
                <div
                  style={{
                    height: "92vh",
                    backgroundImage: `linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.7)), url(${s.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "0 16px",
                  }}
                >
                  <div style={{ maxWidth: 900 }}>
                    <h1
                      style={{
                        fontSize: "3.0rem",
                        lineHeight: 1.1,
                        margin: 0,
                        fontWeight: 800,
                        letterSpacing: 0.4,
                        textShadow: "0 6px 30px rgba(0,0,0,.45)",
                      }}
                    >
                      {s.title}
                    </h1>
                    <p
                      style={{
                        marginTop: 12,
                        fontSize: 18,
                        opacity: 0.92,
                        color: "#e7e7e7",
                      }}
                    >
                      {s.subtitle}
                    </p>
                    <div style={{ marginTop: 20 }}>
                      <a href={s.ctaHref} style={button("white", "black")}>
                        {s.ctaText}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ ...container, padding: "64px 24px" }}>
        <h2
          style={{
            fontSize: 36,
            fontWeight: 800,
            textAlign: "center",
            marginBottom: 28,
          }}
        >
          Featured Projects
        </h2>

        <Slider {...projectsSettings}>
          {PROJECTS.map((p, i) => (
            <div key={i} style={{ padding: 12 }}>
              <article
                style={{
                  background:
                    "linear-gradient(180deg, #151515 0%, #121212 100%)",
                  border: "1px solid #1f1f1f",
                  borderRadius: 16,
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <img
                    src={p.img}
                    alt={p.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transform: "scale(1.02)",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    flex: 1,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: 0, color: "#cfcfcf", fontSize: 14 }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {p.tags.map((t) => (
                      <span key={t} style={tagStyle}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: "auto", display: "flex", gap: 10 }}>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        flex: 1,
                        textAlign: "center",
                        textDecoration: "none",
                        color: "white",
                        border: "1px solid #2a2a2a",
                        borderRadius: 10,
                        padding: "10px 12px",
                      }}
                    >
                      Live
                    </a>
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        flex: 1,
                        textAlign: "center",
                        textDecoration: "none",
                        color: "white",
                        border: "1px solid #2a2a2a",
                        borderRadius: 10,
                        padding: "10px 12px",
                      }}
                    >
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Slider>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ ...container, paddingBottom: 56 }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 16 }}>
          Core Skills
        </h2>
        <div
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}
        >
          {[
            "SQL",
            "Python",
            "Excel (Advanced)",
            "ETL / Data Pipelines",
            "Cloud (AWS/Azure/GCP)",
          ].map((s) => (
            <span key={s} style={tagStyle}>
              {s}
            </span>
          ))}
        </div>

        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>
          Also experienced with
        </h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            "Pandas",
            "NumPy",
            "scikit-learn",
            "Power BI / BI Dashboards",
            "DAX",
            "Data Cleaning & QA",
            "EDA",
            "REST APIs",
            "Git & GitHub",
            "Docker (basics)",
            "Airflow / Orchestration (basics)",
            "dbt (basics)",
          ].map((s) => (
            <span key={s} style={tagStyle}>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* ABOUT — refreshed / aesthetic */}
      <section id="about" style={{ ...container, paddingBottom: 64 }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 12 }}>
          About
        </h2>

        {/* lead paragraph */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: 18,
          }}
        >
          <div
            style={{
              color: "#dadada",
              lineHeight: 1.7,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
              border: "1px solid #1f1f1f",
              borderRadius: 14,
              padding: 18,
            }}
          >
            <p style={{ marginTop: 0 }}>
              I’m a{" "}
              <strong style={{ color: "#f0f0f0" }}>
                data analyst who ships
              </strong>
              : clean schemas, repeatable transformations, and dashboards that
              answer the “so what?”. I partner with stakeholders to translate
              requirements into metrics, automate the boring parts, and surface
              insights teams can act on.
            </p>
            <p style={{ marginBottom: 0 }}>
              My toolkit blends{" "}
              <strong>SQL, Python, and Excel</strong> with practical pipeline
              patterns. I care about <em>trust in data</em>—tests, clear
              definitions, version control—and a calm, reliable delivery
              cadence.
            </p>
          </div>

          {/* right-side highlight card */}
          <div
            style={{
              background:
                "linear-gradient(180deg, #151515 0%, #121212 100%)",
              border: "1px solid #202020",
              borderRadius: 14,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
              Quick Highlights
            </h4>
            <ul
              style={{ margin: 0, paddingLeft: 18, color: "#cfcfcf", lineHeight: 1.7 }}
            >
              <li>Fraud scoring pipeline with feature store & explainability</li>
              <li>NLP summarizer (Pegasus/T5) deployed on Streamlit</li>
              <li>Reusable SQL models and KPI definitions for consistency</li>
            </ul>
          </div>
        </div>

        {/* stats strip */}
        <div
          style={{
            marginTop: 18,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
          }}
        >
          {[
            { k: "Tooling", v: "SQL • Python • Power BI" },
            { k: "Focus", v: "Pipelines • QA • Metrics" },
            { k: "Education", v: "Big Data Analytics • B.Sc. CS" },
          ].map((s) => (
            <div
              key={s.k}
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                border: "1px solid #1f1f1f",
                borderRadius: 12,
                padding: 14,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 12, color: "#a9a9a9" }}>{s.k}</div>
              <div style={{ fontWeight: 700 }}>{s.v}</div>
            </div>
          ))}
        </div>

        {/* Education list */}
        <h3 style={{ fontSize: 18, fontWeight: 700, marginTop: 22 }}>
          Education
        </h3>
        <ul style={{ color: "#cfcfcf", lineHeight: 1.8 }}>
          {ME.education.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      {/* CONTACT / FOOTER */}
      <section
        id="contact"
        style={{ borderTop: "1px solid #1f1f1f", padding: "36px 0", marginTop: 24 }}
      >
        <div style={{ ...container, textAlign: "center" }}>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
            Let’s collaborate
          </h3>
          <p style={{ color: "#cfcfcf" }}>
            Email: {ME.email} • GitHub:{" "}
            <a href={ME.github} style={{ color: "#4da6ff" }}>
              {ME.github.replace("https://", "")}
            </a>{" "}
            • LinkedIn:{" "}
            <a
              href={ME.linkedin}
              style={{ color: "#4da6ff" }}
              target="_blank"
              rel="noreferrer"
            >
              bipin-pandey-613505377
            </a>
          </p>
          <p style={{ color: "#8c8c8c", fontSize: 12 }}>
            © {new Date().getFullYear()} {ME.name}. Built with React + react-slick.
          </p>
        </div>
      </section>
    </div>
  );
}
