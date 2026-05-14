/** @format */

import { useState, useEffect, useRef } from "react";
import React from "react";

const NAV_LINKS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

const SKILLS = [
  { name: "SQL", level: 95, category: "Data" },
  { name: "Python", level: 88, category: "Data" },
  { name: "Power BI", level: 85, category: "Visualization" },
  { name: "Tableau", level: 82, category: "Visualization" },
  { name: "React", level: 78, category: "Dev" },
  { name: "Pandas", level: 90, category: "Data" },
  { name: "Excel", level: 92, category: "Data" },
  { name: "Spark", level: 70, category: "Data" },
  { name: "JavaScript", level: 75, category: "Dev" },
  { name: "dbt", level: 68, category: "Data" },
];

const PROJECTS = [
  {
    title: "Sales Intelligence Dashboard",
    desc: "End-to-end pipeline ingesting 10M+ rows from Salesforce, transforming via dbt, and surfacing KPIs through a live Power BI dashboard used by C-suite.",
    tags: ["SQL", "dbt", "Power BI", "Python"],
    stat: "↑ 34% decision speed",
    color: "#00FFB2",
  },
  {
    title: "Churn Prediction Engine",
    desc: "Built a logistic regression + feature engineering pipeline on 3 years of subscription data. Deployed predictions into CRM for proactive outreach.",
    tags: ["Python", "Pandas", "Scikit-learn", "SQL"],
    stat: "↓ 18% churn rate",
    color: "#FFD700",
  },
  {
    title: "Revenue Attribution Model",
    desc: "Designed a multi-touch attribution model in SQL replacing a last-click model. Revealed 40% of budget was misallocated to low-impact channels.",
    tags: ["SQL", "BigQuery", "Tableau", "Excel"],
    stat: "40% budget reallocation",
    color: "#FF6B6B",
  },
  {
    title: "Real-Time Analytics Platform",
    desc: "React-based internal tool that queries warehouse directly, renders charts with Recharts, and lets non-technical teams slice data without SQL knowledge.",
    tags: ["React", "Python", "FastAPI", "PostgreSQL"],
    stat: "200+ daily active users",
    color: "#A78BFA",
  },
];

const EXPERIENCE = [
  {
    role: "Senior Data Analyst",
    company: "FinTech Corp",
    period: "2022 — Present",
    desc: "Lead analyst for growth & retention. Built data models serving 15 stakeholders. Automated 8 weekly reports saving 12 hrs/week.",
  },
  {
    role: "Data Analyst",
    company: "E-Commerce Startup",
    period: "2020 — 2022",
    desc: "Owned the entire analytics stack from scratch. Implemented Segment + dbt + Metabase. Drove A/B testing culture across product team.",
  },
  {
    role: "Junior Analyst",
    company: "Consulting Agency",
    period: "2018 — 2020",
    desc: "Delivered dashboards and reports for 10+ clients across retail and logistics. Heavy SQL and Excel work with some Python automation.",
  },
];

function AnimatedNumber({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else setCount(Math.floor(start));
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function SkillBar({ skill, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          setTimeout(() => setWidth(skill.level), delay);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skill.level, delay]);
  const catColor = {
    Data: "#00FFB2",
    Visualization: "#FFD700",
    Dev: "#A78BFA",
  }[skill.category];
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 13,
            color: "#e2e8f0",
          }}
        >
          {skill.name}
        </span>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: catColor,
          }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        style={{
          height: 4,
          background: "rgba(255,255,255,0.07)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: catColor,
            borderRadius: 2,
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: `0 0 12px ${catColor}80`,
          }}
        />
      </div>
    </div>
  );
}

export default function Portfolio2() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div
      style={{
        background: "#050a0f",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        color: "#e2e8f0",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #050a0f; } ::-webkit-scrollbar-thumb { background: #00FFB2; border-radius: 2px; }
        html { scroll-behavior: smooth; }
        .cursor-dot { pointer-events: none; position: fixed; width: 8px; height: 8px; background: #00FFB2; border-radius: 50%; transform: translate(-50%, -50%); z-index: 9999; transition: transform 0.1s; mix-blend-mode: difference; }
        .cursor-ring { pointer-events: none; position: fixed; width: 36px; height: 36px; border: 1px solid #00FFB250; border-radius: 50%; transform: translate(-50%, -50%); z-index: 9998; transition: left 0.12s ease, top 0.12s ease; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse-glow { 0%,100%{opacity:0.3} 50%{opacity:0.7} }
        @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(800%)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glitch { 0%,100%{clip-path:inset(0 0 95% 0)} 5%{clip-path:inset(30% 0 50% 0)} 10%{clip-path:inset(70% 0 10% 0)} 15%{clip-path:inset(20% 0 70% 0)} }
        .hero-title { animation: fadeUp 0.9s ease forwards; }
        .hero-sub { animation: fadeUp 0.9s 0.2s ease both; }
        .hero-cta { animation: fadeUp 0.9s 0.4s ease both; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 3px; font-size: 11px; font-family: 'Space Mono', monospace; background: rgba(255,255,255,0.05); color: #94a3b8; margin: 3px; border: 1px solid rgba(255,255,255,0.08); }
        .nav-link { background: none; border: none; cursor: pointer; font-family: 'Space Mono', monospace; font-size: 12px; letter-spacing: 0.08em; padding: 8px 0; transition: color 0.2s; }
        .section-label { font-family: 'Space Mono', monospace; font-size: 11px; letter-spacing: 0.2em; color: #00FFB2; text-transform: uppercase; margin-bottom: 12px; }
        .section-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(32px, 5vw, 52px); line-height: 1.05; color: #f8fafc; }
        .grid-line { position: absolute; background: rgba(0,255,178,0.04); }
        .project-card { transition: transform 0.3s ease, border-color 0.3s ease; cursor: default; }
        .project-card:hover { transform: translateY(-6px); }
        .exp-item { border-left: 1px solid rgba(255,255,255,0.08); padding-left: 24px; position: relative; transition: border-color 0.3s; }
        .exp-item:hover { border-left-color: #00FFB2; }
        .exp-dot { position: absolute; left: -5px; top: 4px; width: 9px; height: 9px; border-radius: 50%; border: 1px solid #00FFB2; background: #050a0f; transition: background 0.3s; }
        .exp-item:hover .exp-dot { background: #00FFB2; }
        input, textarea { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 12px 16px; color: #e2e8f0; font-family: 'Inter', sans-serif; font-size: 14px; width: 100%; outline: none; transition: border-color 0.2s; resize: none; }
        input:focus, textarea:focus { border-color: #00FFB2; }
        input::placeholder, textarea::placeholder { color: #475569; }
        .submit-btn { background: #00FFB2; color: #050a0f; font-family: 'Space Mono', monospace; font-weight: 700; font-size: 13px; letter-spacing: 0.08em; border: none; padding: 14px 36px; cursor: pointer; border-radius: 3px; transition: opacity 0.2s, transform 0.15s; }
        .submit-btn:hover { opacity: 0.88; transform: translateY(-1px); }
      `}</style>

      {/* Custom cursor */}
      <div
        className="cursor-dot"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
      <div
        className="cursor-ring"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* Background grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="grid-line"
            style={{ left: `${i * 14.28}%`, top: 0, bottom: 0, width: 1 }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, #00FFB215 0%, transparent 70%)",
            animation: "pulse-glow 4s ease infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "5%",
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle, #A78BFA10 0%, transparent 70%)",
            animation: "pulse-glow 6s 2s ease infinite",
          }}
        />
      </div>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(5,10,15,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          padding: "0 clamp(20px, 5vw, 80px)",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.3s",
        }}
      >
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 14,
            color: "#00FFB2",
            fontWeight: 700,
          }}
        >
          &lt;YourName /&gt;
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              className="nav-link"
              onClick={() => scrollTo(l)}
              style={{ color: active === l ? "#00FFB2" : "#64748b" }}
            >
              {l}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(20px,5vw,80px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              color: "#00FFB2",
              letterSpacing: "0.2em",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 32,
                height: 1,
                background: "#00FFB2",
              }}
            />
            AVAILABLE FOR HIRE
          </div>
          <h1
            className="hero-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(48px, 8vw, 92px)",
              lineHeight: 0.95,
              color: "#f8fafc",
              marginBottom: 8,
            }}
          >
            Data Analyst
            <br />
            <span style={{ color: "#00FFB2", WebkitTextStroke: "0px" }}>
              & React Dev
            </span>
          </h1>
          <div
            style={{
              width: "100%",
              height: 1,
              background: "linear-gradient(90deg, #00FFB230, transparent)",
              margin: "24px 0",
            }}
          />
          <p
            className="hero-sub"
            style={{
              fontSize: 16,
              color: "#94a3b8",
              lineHeight: 1.7,
              maxWidth: 520,
              fontWeight: 300,
            }}
          >
            Transforming raw data into meaningful insights. I live at the
            intersection of{" "}
            <span style={{ color: "#e2e8f0" }}>SQL mastery</span>,{" "}
            <span style={{ color: "#e2e8f0" }}>Python pipelines</span>, and{" "}
            <span style={{ color: "#e2e8f0" }}>React interfaces</span> that make
            data accessible.
          </p>
          <div
            className="hero-cta"
            style={{
              display: "flex",
              gap: 16,
              marginTop: 40,
              flexWrap: "wrap",
            }}
          >
            <button className="submit-btn" onClick={() => scrollTo("Projects")}>
              View Projects
            </button>
            <button
              onClick={() => scrollTo("Contact")}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#e2e8f0",
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                padding: "14px 36px",
                cursor: "pointer",
                borderRadius: 3,
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "#00FFB2")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)")
              }
            >
              Get in Touch
            </button>
          </div>
          <div style={{ display: "flex", gap: 40, marginTop: 64 }}>
            {[
              ["5+", "Years Exp."],
              ["50+", "Dashboards"],
              ["10M+", "Rows Processed"],
            ].map(([n, l]) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 28,
                    color: "#00FFB2",
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    color: "#475569",
                    marginTop: 2,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Floating terminal */}
        <div
          style={{
            position: "absolute",
            right: "clamp(20px, 8vw, 120px)",
            top: "50%",
            transform: "translateY(-50%)",
            width: 300,
            display: "none",
            animation: "float 5s ease infinite",
          }}
          className="terminal-float"
        >
          <div
            style={{
              background: "#0d1117",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
            }}
          >
            <div
              style={{
                background: "#161b22",
                padding: "10px 16px",
                display: "flex",
                gap: 6,
                alignItems: "center",
              }}
            >
              {["#FF6B6B", "#FFD700", "#00FFB2"].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
              ))}
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: "#475569",
                  marginLeft: 8,
                }}
              >
                query.sql
              </span>
            </div>
            <div
              style={{
                padding: 16,
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: "#A78BFA" }}>SELECT</span>
              <br />
              <span style={{ color: "#e2e8f0", paddingLeft: 16 }}>
                revenue,
              </span>
              <br />
              <span style={{ color: "#e2e8f0", paddingLeft: 16 }}>
                churn_rate,
              </span>
              <br />
              <span style={{ color: "#e2e8f0", paddingLeft: 16 }}>
                insights
              </span>
              <br />
              <span style={{ color: "#A78BFA" }}>FROM</span>{" "}
              <span style={{ color: "#00FFB2" }}>raw_data</span>
              <br />
              <span style={{ color: "#A78BFA" }}>WHERE</span>
              <br />
              <span style={{ color: "#e2e8f0", paddingLeft: 16 }}>
                value <span style={{ color: "#FFD700" }}>&gt; 0</span>
              </span>
              <br />
              <span style={{ color: "#475569" }}>-- ✓ 10M rows returned</span>
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 14,
                  background: "#00FFB2",
                  marginLeft: 4,
                  verticalAlign: "middle",
                  animation: "blink 1s infinite",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          padding: "120px clamp(20px,5vw,80px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <div className="section-label">About Me</div>
            <h2 className="section-title" style={{ marginBottom: 24 }}>
              I turn noise into
              <br />
              <span style={{ color: "#00FFB2" }}>signal.</span>
            </h2>
            <p
              style={{
                color: "#94a3b8",
                lineHeight: 1.8,
                marginBottom: 16,
                fontWeight: 300,
              }}
            >
              I'm a data analyst who writes production SQL before breakfast and
              ships React dashboards before lunch. My obsession: making complex
              data intuitive for every stakeholder, not just the technical ones.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontWeight: 300 }}>
              When I'm not wrangling datasets, I'm building internal tools that
              let non-technical teams self-serve on data — because the best
              insight is the one that actually gets used.
            </p>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            {[
              { label: "Dashboards Built", value: 50, suffix: "+" },
              { label: "Rows Processed", value: 10, suffix: "M+" },
              { label: "Stakeholders Served", value: 30, suffix: "+" },
              { label: "Automated Reports", value: 20, suffix: "+" },
            ].map(({ label, value, suffix }) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 6,
                  padding: "24px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 36,
                    color: "#00FFB2",
                  }}
                >
                  <AnimatedNumber target={value} suffix={suffix} />
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    color: "#475569",
                    marginTop: 4,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        style={{
          padding: "120px clamp(20px,5vw,80px)",
          background: "rgba(255,255,255,0.01)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-label">Skills</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            My Tech Stack
          </h2>
          <p
            style={{
              color: "#475569",
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              marginBottom: 52,
            }}
          >
            <span style={{ color: "#00FFB2" }}>■</span> Data &nbsp;&nbsp;
            <span style={{ color: "#FFD700" }}>■</span> Visualization
            &nbsp;&nbsp;
            <span style={{ color: "#A78BFA" }}>■</span> Dev
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 60px",
            }}
          >
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} skill={s} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{
          padding: "120px clamp(20px,5vw,80px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-label">Projects</div>
          <h2 className="section-title" style={{ marginBottom: 56 }}>
            Work that
            <br />
            moves the needle.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {PROJECTS.map((p, i) => (
              <div
                key={i}
                className="project-card"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${hoveredProject === i ? p.color + "40" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 8,
                  padding: 28,
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={() => setHoveredProject(i)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: p.color,
                    opacity: hoveredProject === i ? 1 : 0,
                    transition: "opacity 0.3s",
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    color: p.color,
                    marginBottom: 12,
                    background: p.color + "15",
                    display: "inline-block",
                    padding: "3px 10px",
                    borderRadius: 3,
                  }}
                >
                  {p.stat}
                </div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#f8fafc",
                    marginBottom: 10,
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    color: "#64748b",
                    fontSize: 14,
                    lineHeight: 1.7,
                    marginBottom: 18,
                    fontWeight: 300,
                  }}
                >
                  {p.desc}
                </p>
                <div>
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        style={{
          padding: "120px clamp(20px,5vw,80px)",
          background: "rgba(255,255,255,0.01)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="section-label">Experience</div>
          <h2 className="section-title" style={{ marginBottom: 56 }}>
            The journey.
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {EXPERIENCE.map((e, i) => (
              <div key={i} className="exp-item">
                <div className="exp-dot" />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#f8fafc",
                      }}
                    >
                      {e.role}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 12,
                        color: "#00FFB2",
                        marginTop: 2,
                      }}
                    >
                      {e.company}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 11,
                      color: "#475569",
                      marginTop: 4,
                    }}
                  >
                    {e.period}
                  </div>
                </div>
                <p
                  style={{
                    color: "#64748b",
                    fontSize: 14,
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          padding: "120px clamp(20px,5vw,80px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div
            className="section-label"
            style={{ justifyContent: "center", display: "flex" }}
          >
            Contact
          </div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Let's build something
            <br />
            <span style={{ color: "#00FFB2" }}>data-driven.</span>
          </h2>
          <p
            style={{
              color: "#475569",
              fontSize: 14,
              marginBottom: 48,
              fontWeight: 300,
            }}
          >
            Have a dataset to tame, a dashboard to build, or a role to fill?
            Let's talk.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              textAlign: "left",
            }}
          >
            <input placeholder="Your name" />
            <input placeholder="your@email.com" type="email" />
            <textarea
              placeholder="Tell me about your data challenge..."
              rows={5}
            />
            <button className="submit-btn" style={{ alignSelf: "flex-end" }}>
              Send Message →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "24px clamp(20px,5vw,80px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            color: "#1e293b",
          }}
        >
          © 2025 YourName
        </span>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: "#1e293b",
          }}
        >
          Built with React + ☕
        </span>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          nav > div:last-child { display: none; }
        }
        @media (min-width: 900px) {
          .terminal-float { display: block !important; }
        }
      `}</style>
    </div>
  );
}
