/** @format */

import { useState, useEffect, useRef } from "react";
import React from "react";

const NAV_LINKS = [
  "About",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
];

const SKILLS = [
  {
    icon: "📊",
    title: "Power BI",
    desc: "Power Query · DAX · ETL · Data Modeling · Visualization · Reporting",
  },
  {
    icon: "🛢️",
    title: "MySQL",
    desc: "Queries · Joins · Aggregate Functions · Window Functions · Subqueries",
  },
  {
    icon: "📗",
    title: "Advanced Excel",
    desc: "Pivot Tables · Charts · Lookups · Power Query · Power Pivot",
  },
  {
    icon: "🐍",
    title: "Python",
    desc: "NumPy · Matplotlib · Data Manipulation & Visualization",
  },
  {
    icon: "📉",
    title: "Visualization",
    desc: "Tableau · AWS QuickSight · Interactive Dashboards",
  },
  {
    icon: "🧠",
    title: "Soft Skills",
    desc: "Statistics · Analytical Thinking · Problem Solving · Communication",
  },
];

const PROJECTS = [
  {
    category: "Excel",
    color: "#22c55e",
    items: [
      {
        title: "Sales Analysis Dashboard",
        tags: ["Excel", "Power Query", "Dashboard", "KPIs"],
        points: [
          "Cleaned and transformed raw sales data using Power Query for accuracy.",
          "Built an interactive dashboard showing KPIs, top-selling products & regional trends.",
          "Dynamic slicers for drill-down into regional data — cut manual reporting time by 30%.",
        ],
        link: "#",
      },
    ],
  },
  {
    category: "Power BI · Tableau",
    color: "#f59e0b",
    items: [
      {
        title: "Banking Data Analytics Dashboard",
        tags: ["Power BI", "Tableau", "SQL", "Banking", "100K+ Records"],
        points: [
          "Analyzed 100,000+ customer transactions (debit, credit, balances) for branch efficiency.",
          "Engineered interactive dashboards comparing ICICI, Axis & Kotak branch performance.",
          "Uncovered Debit vs. Credit trends enabling faster identification of regional growth opportunities.",
          "Developed optimized SQL queries for data transformation powering the visual layer.",
        ],
        link: "#",
      },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Data Analyst Intern",
    company: "Aivariant",
    period: "May 2025 – Aug 2025",
    color: "#64b5f6",
    points: [
      "Extracted, cleaned & visualized transaction data for 100,000+ banking customers supporting executive decisions.",
      "Built interactive Tableau & Power BI dashboards focused on branch-wise volume & payment methods.",
      "Improved data handling efficiency by 20% through advanced Excel formulas & Power Query.",
      "Delivered insights that directly influenced financial risk analysis across multiple branches.",
    ],
  },
  {
    role: "Full Stack Intern (MERN)",
    company: "Curious Ecosystem",
    period: "Jan 2024 – Dec 2024",
    color: "#a78bfa",
    points: [
      "Achieved 95% success rate in on-time feature delivery and bug-free deployments.",
      "Designed & maintained web applications using JavaScript, React & Node.js.",
      "Optimized MongoDB & MySQL queries, reducing page load times by 20%.",
    ],
  },
];

const CERTS = [
  {
    icon: "📊",
    title: "ExcelR Data Analytics",
    sub: "July 2025 · End-to-end Analytics",
    link: "https://drive.google.com/file/d/1qcrNJMRBBsFbxgVMj2NZYGq6q-mjBg-E/view",
  },
  {
    icon: "☁️",
    title: "Amazon QuickSight",
    sub: "AWS BI & Cloud Visualization",
    link: "https://drive.google.com/file/d/1hThMtpp5nwk3N62W5rH8RxMSaSem4xDh/view",
  },
  {
    icon: "🔷",
    title: "Deloitte Data Analytics",
    sub: "Industry Analytics Program",
    link: "https://drive.google.com/file/d/1gk1Eu1Ou1Ip6Rki3nHUEVFVXcPJGLhM4/view",
  },
  {
    icon: "📈",
    title: "Generative AI for Data Analysis - Microsoft",
    sub: "Certified Coursera By Microsoft",
    link: "https://drive.google.com/file/d/1F8z_6JNv3RBdugxP0X0Dae-cMiN0ypex/view",
  },
  {
    icon: "🛢️",
    title: "SQL – HackerRank",
    sub: "Certified SQL Proficiency",
    link: "https://www.hackerrank.com/certificates/481b37116d00",
  },
  {
    icon: "🌐",
    title: "Cloud Computing",
    sub: "Cloud Platforms & Architecture",
    link: "https://drive.google.com/file/d/1xFokMZJlumSGYBSBi0FMlVm6O-Tq3XSk/view",
  },
  {
    icon: "🐍",
    title: "Python",
    sub: "Data Analysis & Visualization",
    link: "https://drive.google.com/file/d/1lAehcnB1ElAlBj1OYF_6j2xeYlAYVX5f/view",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
      }}
    >
      {children}
    </div>
  );
}

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Chetan_portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "Data Analyst";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTypedText(fullText.slice(0, ++i));
      if (i >= fullText.length) clearInterval(t);
    }, 80);
    return () => clearInterval(t);
  }, []);

  // useEffect(() => {
  //   const onScroll = () => {
  //     setScrolled(window.scrollY > 40);
  //     const sections = NAV_LINKS.map((n) =>
  //       document.getElementById(n.toLowerCase()),
  //     );
  //     const curr = sections.find(
  //       (s) => s && s.getBoundingClientRect().top < 120,
  //     );
  //     if (curr) setActive(curr.id.charAt(0).toUpperCase() + curr.id.slice(1));
  //   };
  //   window.addEventListener("scroll", onScroll);
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_LINKS.map((n) =>
        document.getElementById(n.toLowerCase()),
      );

      let currentSection = "About";

      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection =
              section.id.charAt(0).toUpperCase() + section.id.slice(1);
          }
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const s = {
    root: {
      fontFamily: "'Syne', 'Segoe UI', sans-serif",
      background: "#080c14",
      color: "#c8d6ef",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    // NAV
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 200,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 2.5rem",
      height: 64,
      background: scrolled ? "rgba(8,12,20,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(100,181,246,0.1)" : "none",
      transition: "all 0.3s ease",
    },
    brand: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "1.3rem",
      background: "linear-gradient(135deg, #64b5f6, #a78bfa)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      cursor: "pointer",
      letterSpacing: 1,
    },
    navLinks: { display: "flex", gap: "2rem", listStyle: "none" },
    navLink: (n) => ({
      color: active === n ? "#64b5f6" : "#6b84a8",
      fontSize: "0.82rem",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      borderBottom:
        active === n ? "2px solid #64b5f6" : "2px solid transparent",
      paddingBottom: 2,
      transition: "color 0.2s, border-color 0.2s",
    }),
    hamburger: {
      display: "none",
      flexDirection: "column",
      gap: 5,
      cursor: "pointer",
      background: "none",
      border: "none",
      padding: 4,
    },
    mobileMenu: {
      position: "fixed",
      top: 64,
      left: 0,
      width: "100%",
      zIndex: 199,
      background: "rgba(8,12,20,0.98)",
      borderBottom: "1px solid rgba(100,181,246,0.1)",
      padding: "1rem 2rem",
      display: menuOpen ? "flex" : "none",
      flexDirection: "column",
      gap: "1rem",
    },

    // HERO
    hero: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      textAlign: "center",
      padding: "100px 2rem 4rem",
      position: "relative",
      overflow: "hidden",
    },
    heroBg: {
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(100,181,246,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(167,139,250,0.08) 0%, transparent 50%)",
      pointerEvents: "none",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "rgba(100,181,246,0.08)",
      border: "1px solid rgba(100,181,246,0.2)",
      color: "#90caf9",
      fontSize: "0.75rem",
      fontWeight: 700,
      letterSpacing: "2.5px",
      textTransform: "uppercase",
      padding: "7px 20px",
      borderRadius: 100,
      marginBottom: "1.8rem",
      animation: "fadeDown 0.6s ease both",
    },
    h1: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
      lineHeight: 1.05,
      color: "#fff",
      marginBottom: "0.5rem",
      animation: "fadeDown 0.7s 0.1s ease both",
    },
    h1accent: {
      background: "linear-gradient(135deg, #64b5f6 20%, #a78bfa 80%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    cursor: {
      display: "inline-block",
      width: 3,
      height: "1em",
      background: "#64b5f6",
      marginLeft: 2,
      verticalAlign: "middle",
      animation: "blink 1s step-end infinite",
    },
    tagline: {
      fontSize: "1.15rem",
      color: "#6b84a8",
      maxWidth: 560,
      margin: "0.8rem auto 2.5rem",
      lineHeight: 1.7,
      animation: "fadeDown 0.7s 0.2s ease both",
    },
    heroButtons: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap",
      justifyContent: "center",
      animation: "fadeDown 0.7s 0.3s ease both",
    },
    heroStats: {
      display: "flex",
      gap: "3rem",
      justifyContent: "center",
      flexWrap: "wrap",
      marginTop: "3.5rem",
      animation: "fadeDown 0.7s 0.45s ease both",
    },
    stat: { textAlign: "center" },
    statNum: {
      fontFamily: "'Syne', sans-serif",
      fontSize: "2.2rem",
      fontWeight: 800,
      background: "linear-gradient(135deg, #64b5f6, #a78bfa)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    statLabel: {
      color: "#6b84a8",
      fontSize: "0.78rem",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
    },

    // BUTTONS
    btnPrimary: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "13px 30px",
      borderRadius: 8,
      background: "linear-gradient(135deg, #64b5f6, #42a5f5)",
      color: "#080c14",
      fontWeight: 800,
      fontSize: "0.82rem",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      border: "none",
      cursor: "pointer",
      boxShadow: "0 4px 20px rgba(100,181,246,0.3)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    btnOutline: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "12px 28px",
      borderRadius: 8,
      background: "transparent",
      border: "1.5px solid rgba(100,181,246,0.3)",
      color: "#90caf9",
      fontWeight: 700,
      fontSize: "0.82rem",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "border-color 0.2s, background 0.2s, transform 0.2s",
    },

    // SECTION
    section: (bg) => ({
      padding: "6rem 2rem",
      background: bg || "transparent",
    }),
    inner: { maxWidth: 1120, margin: "0 auto" },
    sectionHead: { marginBottom: "3.5rem" },
    sectionLabel: {
      display: "inline-block",
      color: "#64b5f6",
      fontSize: "0.72rem",
      fontWeight: 700,
      letterSpacing: "3px",
      textTransform: "uppercase",
      marginBottom: "0.6rem",
    },
    sectionTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
      color: "#fff",
      lineHeight: 1.2,
    },
    sectionSub: { color: "#6b84a8", marginTop: "0.5rem", fontSize: "1rem" },

    // ABOUT
    aboutGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "4rem",
      alignItems: "start",
    },
    aboutText: { color: "#8a9bbd", lineHeight: 1.85, fontSize: "1rem" },
    skillsGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1rem",
    },
    skillCard: {
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(100,181,246,0.1)",
      borderRadius: 12,
      padding: "1.2rem 1.4rem",
      transition: "border-color 0.2s, transform 0.2s, background 0.2s",
      cursor: "default",
    },
    skillIcon: { fontSize: "1.6rem", marginBottom: "0.5rem" },
    skillTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      color: "#e0ecff",
      fontSize: "0.9rem",
      marginBottom: "0.3rem",
    },
    skillDesc: { color: "#6b84a8", fontSize: "0.78rem", lineHeight: 1.6 },
    pills: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      marginTop: "2rem",
    },
    pill: {
      background: "rgba(100,181,246,0.08)",
      border: "1px solid rgba(100,181,246,0.18)",
      color: "#90caf9",
      padding: "5px 14px",
      borderRadius: 100,
      fontSize: "0.8rem",
      fontWeight: 600,
    },

    // PROJECTS
    catLabel: (color) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: `${color}18`,
      border: `1px solid ${color}44`,
      color,
      padding: "5px 16px",
      borderRadius: 6,
      fontSize: "0.75rem",
      fontWeight: 700,
      letterSpacing: "2px",
      textTransform: "uppercase",
      marginBottom: "1.5rem",
    }),
    projectGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))",
      gap: "1.5rem",
    },
    projectCard: {
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(100,181,246,0.1)",
      borderRadius: 14,
      padding: "2rem",
      position: "relative",
      overflow: "hidden",
      transition: "transform 0.25s, border-color 0.25s, box-shadow 0.25s",
    },
    projectTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "1.15rem",
      color: "#e0ecff",
      marginBottom: "1rem",
    },
    projectPoint: {
      color: "#8a9bbd",
      fontSize: "0.88rem",
      paddingLeft: "1.3rem",
      position: "relative",
      marginBottom: "0.5rem",
      lineHeight: 1.65,
    },
    tagRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.4rem",
      marginTop: "1.2rem",
    },
    tag: {
      background: "rgba(100,181,246,0.08)",
      color: "#64b5f6",
      fontSize: "0.7rem",
      fontWeight: 700,
      padding: "3px 10px",
      borderRadius: 5,
      letterSpacing: "0.5px",
    },

    // EXPERIENCE
    expCard: {
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(100,181,246,0.1)",
      borderRadius: 14,
      padding: "2rem",
      marginBottom: "1.5rem",
      transition: "border-color 0.2s, transform 0.2s",
    },
    expMeta: {
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "0.75rem",
      marginBottom: "1rem",
    },
    expRole: {
      fontFamily: "'Syne',sans-serif",
      fontWeight: 800,
      fontSize: "1.1rem",
      color: "#fff",
    },
    expCompany: (c) => ({
      background: `${c}20`,
      border: `1px solid ${c}44`,
      color: c,
      padding: "3px 12px",
      borderRadius: 6,
      fontSize: "0.82rem",
      fontWeight: 700,
    }),
    expPeriod: {
      marginLeft: "auto",
      color: "#6b84a8",
      fontSize: "0.8rem",
      background: "rgba(255,255,255,0.04)",
      padding: "3px 12px",
      borderRadius: 6,
    },
    expPoint: {
      color: "#8a9bbd",
      fontSize: "0.9rem",
      paddingLeft: "1.5rem",
      position: "relative",
      marginBottom: "0.5rem",
      lineHeight: 1.65,
    },

    // CERTS
    certGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
      gap: "4.2rem",
    },
    certCard: {
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(100,181,246,0.1)",
      borderRadius: 12,
      padding: "1.4rem",
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      transition: "border-color 0.2s, transform 0.2s",
    },
    certIcon: {
      width: 48,
      height: 48,
      flexShrink: 0,
      background: "rgba(100,181,246,0.1)",
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.5rem",
    },
    certTitle: {
      fontFamily: "'Syne',sans-serif",
      fontWeight: 700,
      color: "#e0ecff",
      fontSize: "0.92rem",
      marginBottom: 5,
    },
    certSub: { color: "#6b84a8", fontSize: "0.78rem" },

    // CONTACT
    contactGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "3rem",
      alignItems: "start",
    },
    contactLink: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      padding: "1rem 1.2rem",
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(100,181,246,0.1)",
      borderRadius: 10,
      textDecoration: "none",
      marginBottom: "1rem",
      transition: "border-color 0.2s, transform 0.2s, background 0.2s",
      cursor: "pointer",
    },
    contactIcon: {
      width: 44,
      height: 44,
      flexShrink: 0,
      background: "rgba(100,181,246,0.1)",
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
    },

    footer: {
      textAlign: "center",
      padding: "2rem",
      borderTop: "1px solid rgba(100,181,246,0.08)",
      color: "#4a5f80",
      fontSize: "0.85rem",
    },
  };

  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredProj, setHoveredProj] = useState(null);
  const [hoveredExp, setHoveredExp] = useState(null);
  const [hoveredCert, setHoveredCert] = useState(null);
  const [hoveredContact, setHoveredContact] = useState(null);
  const [hoveredBtnP, setHoveredBtnP] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div style={s.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#080c14}
        ::-webkit-scrollbar-thumb{background:#64b5f644;border-radius:3px}
        @media(max-width:768px){
          .navLinks{display:none!important}
          .hamburger{display:flex!important}
          .aboutGrid{grid-template-columns:1fr!important;gap:2rem!important}
          .skillsGrid{grid-template-columns:1fr!important}
          .contactGrid{grid-template-columns:1fr!important}
        }
      `}</style>

      {/* FLOATING ORBS */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(100,181,246,0.06) 0%, transparent 70%)",
            top: -200,
            right: -200,
            animation: "pulse 8s ease infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)",
            bottom: 200,
            left: -150,
            animation: "pulse 10s 2s ease infinite",
          }}
        />
      </div>

      {/* NAV */}
      <nav style={s.nav}>
        <span
          style={s.brand}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          CS.
        </span>
        <ul style={s.navLinks} className="navLinks">
          {NAV_LINKS.map((n) => (
            <li key={n}>
              <span
                style={s.navLink(n)}
                onClick={() => {
                  scrollTo(n.toLowerCase());
                  setActive(n);
                }}
              >
                {n}
              </span>
            </li>
          ))}
        </ul>
        <button
          style={s.hamburger}
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 22,
                height: 2,
                background: "#64b5f6",
                borderRadius: 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div style={s.mobileMenu}>
        {NAV_LINKS.map((n) => (
          <span
            key={n}
            style={{
              color: "#90caf9",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
            onClick={() => {
              scrollTo(n.toLowerCase());
              setMenuOpen(false);
            }}
          >
            {n}
          </span>
        ))}
      </div>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBg} />

        {/* Grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(100,181,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100,181,246,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={s.badge}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#22c55e",
                animation: "pulse 2s infinite",
              }}
            />
            Available for Opportunities · Pune, India
          </div>

          <h1 style={s.h1}>
            Hi, I'm <span style={s.h1accent}>Chetan Shinde</span>
          </h1>

          <div
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.4rem, 3.5vw, 2.4rem)",
              color: "#6b84a8",
              marginBottom: "1rem",
              minHeight: "2.5rem",
            }}
          >
            {typedText}
            <span style={s.cursor} />
          </div>

          <p style={s.tagline}>
            I transform raw data into actionable insights using Python, SQL,
            Power BI, Tableau & AWS QuickSight. Turning complexity into clarity,
            one dashboard at a time.
          </p>

          <div style={s.heroButtons}>
            <button
              style={{
                ...s.btnPrimary,
                transform: hoveredBtnP ? "translateY(-3px)" : "none",
                boxShadow: hoveredBtnP
                  ? "0 8px 30px rgba(100,181,246,0.45)"
                  : "0 4px 20px rgba(100,181,246,0.3)",
              }}
              onMouseEnter={() => setHoveredBtnP(true)}
              onMouseLeave={() => setHoveredBtnP(false)}
              onClick={() => scrollTo("projects")}
            >
              🚀 View My Work
            </button>

            <button
              style={{ ...s.btnOutline }}
              onClick={() => scrollTo("contact")}
            >
              ✉️ Get In Touch
            </button>

            <a
              href="https://github.com/Chetanshinde123"
              target="_blank"
              rel="noreferrer"
              style={{ ...s.btnOutline, textDecoration: "none" }}
            >
              🐙 GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/chetan-shinde-734b051b8/"
              target="_blank"
              rel="noreferrer"
              style={{ ...s.btnOutline, textDecoration: "none" }}
            >
              💼 LinkedIn
            </a>
          </div>

          <div style={s.heroStats}>
            {[
              ["20%", "Efficiency Gain"],
              ["100K+", "Records Analyzed"],
              ["2", "Internships"],
              ["7", "Certifications"],
            ].map(([num, label]) => (
              <div key={label} style={s.stat}>
                <div style={s.statNum}>{num}</div>
                <div style={s.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={s.section("rgba(255,255,255,0.015)")}>
        <div style={s.inner}>
          <FadeIn>
            <div style={s.sectionHead}>
              <div style={s.sectionLabel}>// 01 · About</div>
              <h2 style={s.sectionTitle}>About Me</h2>
              <p style={s.sectionSub}>
                Detail-oriented analyst who turns complexity into clarity.
              </p>
            </div>
          </FadeIn>

          <div style={s.aboutGrid} className="aboutGrid">
            <FadeIn delay={0.1}>
              <div style={s.aboutText}>
                <p style={{ marginBottom: "1rem" }}>
                  Hello There! 👋 Welcome to my portfolio! 😃
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  ➺ I'm a{" "}
                  <strong style={{ color: "#90caf9" }}>
                    Detail-oriented Data Analyst
                  </strong>{" "}
                  with a passion for uncovering insights hidden within complex
                  datasets. BE graduate (CGPA 7.59) from Dhole Patil College of
                  Engineering, with a successful transition into data analytics.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  ➺ My core toolkit includes{" "}
                  <strong style={{ color: "#90caf9" }}>
                    Python, SQL, Excel, Power BI, Tableau, and AWS QuickSight
                  </strong>
                  . I specialize in EDA, ETL pipelines, and building dashboards
                  that influence real business decisions.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  ➺ During my internship at{" "}
                  <strong style={{ color: "#90caf9" }}>Aivariant</strong>, I
                  worked with 100,000+ banking customer transaction records —
                  improving data handling efficiency by 20% and supporting
                  executive-level financial risk analysis.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  ➺ My background also includes full-stack development (MERN),
                  giving me a technical edge that amplifies my analytics work.
                </p>
                <div style={s.pills}>
                  {[
                    "Power BI",
                    "Tableau",
                    "MySQL",
                    "Python",
                    "AWS QuickSight",
                    "Advanced Excel",
                    "DAX",
                    "ETL",
                    "EDA",
                    "Statistics",
                  ].map((p) => (
                    <span key={p} style={s.pill}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div style={s.skillsGrid} className="skillsGrid">
                {SKILLS.map((sk, i) => (
                  <div
                    key={i}
                    style={{
                      ...s.skillCard,
                      borderColor:
                        hoveredSkill === i
                          ? "rgba(100,181,246,0.45)"
                          : "rgba(100,181,246,0.1)",
                      background:
                        hoveredSkill === i
                          ? "rgba(100,181,246,0.06)"
                          : "rgba(255,255,255,0.025)",
                      transform:
                        hoveredSkill === i ? "translateY(-4px)" : "none",
                    }}
                    onMouseEnter={() => setHoveredSkill(i)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div style={s.skillIcon}>{sk.icon}</div>
                    <div style={s.skillTitle}>{sk.title}</div>
                    <div style={s.skillDesc}>{sk.desc}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={s.section()}>
        <div style={s.inner}>
          <FadeIn>
            <div style={s.sectionHead}>
              <div style={s.sectionLabel}>// 02 · Projects</div>
              <h2 style={s.sectionTitle}>My Projects</h2>
              <p style={s.sectionSub}>
                Real-world data problems solved with practical, visual
                solutions.
              </p>
            </div>
          </FadeIn>

          {PROJECTS.map((cat, ci) => (
            <div key={ci} style={{ marginBottom: "3rem" }}>
              <FadeIn delay={0.1 * ci}>
                <div style={s.catLabel(cat.color)}>{cat.category}</div>
              </FadeIn>
              <div style={s.projectGrid}>
                {cat.items.map((proj, pi) => {
                  const k = `${ci}-${pi}`;
                  return (
                    <FadeIn key={k} delay={0.15 * pi}>
                      <div
                        style={{
                          ...s.projectCard,
                          borderColor:
                            hoveredProj === k
                              ? cat.color + "66"
                              : "rgba(100,181,246,0.1)",
                          transform:
                            hoveredProj === k ? "translateY(-6px)" : "none",
                          boxShadow:
                            hoveredProj === k
                              ? `0 16px 48px ${cat.color}18`
                              : "none",
                        }}
                        onMouseEnter={() => setHoveredProj(k)}
                        onMouseLeave={() => setHoveredProj(null)}
                      >
                        {/* Top accent bar */}
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 3,
                            background: `linear-gradient(90deg, ${cat.color}, transparent)`,
                            opacity: hoveredProj === k ? 1 : 0.3,
                            transition: "opacity 0.2s",
                            borderRadius: "14px 14px 0 0",
                          }}
                        />

                        <h3 style={s.projectTitle}>{proj.title}</h3>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                          {proj.points.map((pt, ii) => (
                            <li key={ii} style={s.projectPoint}>
                              <span
                                style={{
                                  position: "absolute",
                                  left: 0,
                                  color: cat.color,
                                  fontSize: "0.7rem",
                                  top: "0.45rem",
                                }}
                              >
                                ✦
                              </span>
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <div style={s.tagRow}>
                          {proj.tags.map((t) => (
                            <span
                              key={t}
                              style={{
                                ...s.tag,
                                color: cat.color,
                                background: `${cat.color}12`,
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div style={{ marginTop: "1.2rem" }}>
                          <a
                            href={proj.link}
                            style={{
                              color: cat.color,
                              fontSize: "0.8rem",
                              fontWeight: 700,
                              textDecoration: "none",
                              letterSpacing: "1px",
                              textTransform: "uppercase",
                            }}
                          >
                            View Project →
                          </a>
                        </div>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={s.section("rgba(255,255,255,0.015)")}>
        <div style={s.inner}>
          <FadeIn>
            <div style={s.sectionHead}>
              <div style={s.sectionLabel}>// 03 · Experience</div>
              <h2 style={s.sectionTitle}>Experience</h2>
              <p style={s.sectionSub}>
                Hands-on internships that shaped my analytical mindset.
              </p>
            </div>
          </FadeIn>

          {EXPERIENCE.map((exp, i) => (
            <FadeIn key={i} delay={0.15 * i}>
              <div
                style={{
                  ...s.expCard,
                  borderColor:
                    hoveredExp === i
                      ? exp.color + "55"
                      : "rgba(100,181,246,0.1)",
                  transform: hoveredExp === i ? "translateX(6px)" : "none",
                }}
                onMouseEnter={() => setHoveredExp(i)}
                onMouseLeave={() => setHoveredExp(null)}
              >
                <div
                  style={{
                    width: 4,
                    height: "100%",
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    background: exp.color,
                    borderRadius: "14px 0 0 14px",
                    opacity: hoveredExp === i ? 1 : 0.3,
                    transition: "opacity 0.2s",
                  }}
                />
                <div style={s.expMeta}>
                  <span style={s.expRole}>{exp.role}</span>
                  <span style={s.expCompany(exp.color)}>{exp.company}</span>
                  <span style={s.expPeriod}>{exp.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {exp.points.map((pt, ii) => (
                    <li key={ii} style={s.expPoint}>
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          fontSize: "0.75rem",
                          top: "0.35rem",
                        }}
                      >
                        ✅
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={s.section()}>
        <div style={s.inner}>
          <FadeIn>
            <div style={s.sectionHead}>
              <div style={s.sectionLabel}>// 04 · Certifications</div>
              <h2 style={s.sectionTitle}>Certifications</h2>
              <p style={s.sectionSub}>
                Continuous learning is the foundation of great analysis.
              </p>
            </div>
          </FadeIn>
          <div style={s.certGrid}>
            {CERTS.map((cert, i) => (
              <FadeIn key={i} delay={0.08 * i}>
                <div
                  style={{
                    ...s.certCard,
                    borderColor:
                      hoveredCert === i
                        ? "rgba(100,181,246,0.4)"
                        : "rgba(100,181,246,0.1)",
                    transform: hoveredCert === i ? "translateY(-4px)" : "none",
                    background:
                      hoveredCert === i
                        ? "rgba(100,181,246,0.04)"
                        : "rgba(255,255,255,0.025)",
                  }}
                  onMouseEnter={() => setHoveredCert(i)}
                  onMouseLeave={() => setHoveredCert(null)}
                  onClick={() => cert.img}
                >
                  <div style={s.certIcon}>{cert.icon}</div>
                  <div>
                    <div style={s.certTitle}>{cert.title}</div>
                    <div style={s.certSub}>{cert.sub}</div>
                    <div style={{ marginTop: "0.8rem" }}>
                      <button
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          color: "#64b5f6",
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                        }}
                        onClick={(e) => {
                          e.stopPropagation(); // prevents card click conflict
                          window.open(cert.link, "_blank");
                        }}
                      >
                        View Certificate →
                      </button>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={s.section("rgba(255,255,255,0.015)")}>
        <div style={s.inner}>
          <FadeIn>
            <div style={s.sectionHead}>
              <div style={s.sectionLabel}>// 05 · Contact</div>
              <h2 style={s.sectionTitle}>Let's Connect</h2>
              <p style={s.sectionSub}>
                Open to opportunities, collaborations & data conversations.
              </p>
            </div>
          </FadeIn>

          <div style={s.contactGrid} className="contactGrid">
            <FadeIn delay={0.1}>
              <div>
                <p
                  style={{
                    color: "#8a9bbd",
                    lineHeight: 1.85,
                    marginBottom: "2rem",
                    fontSize: "1.05rem",
                  }}
                >
                  I'm always excited to work on new data challenges and
                  collaborate with passionate teams. Whether you have a project
                  in mind or just want to chat analytics — feel free to reach
                  out! 🚀
                </p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <button
                    style={s.btnPrimary}
                    onClick={() =>
                      window.open("https://mail.google.com/mail/u/0/#inbox")
                    }
                  >
                    ✉️ Send Email
                  </button>
                  <a
                    href="https://www.linkedin.com/in/chetan-shinde-734b051b8/"
                    target="_blank"
                    rel="noreferrer"
                    style={{ ...s.btnOutline, textDecoration: "none" }}
                  >
                    💼 LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div>
                {[
                  {
                    icon: "✉️",
                    label: "Email",
                    val: "shindechetan3408@gmail.com",
                    href: null,
                  },
                  {
                    icon: "📞",
                    label: "Phone",
                    val: "+91 8530046165",
                    href: null,
                  },
                  {
                    icon: "🐙",
                    label: "GitHub",
                    val: "View my repositories",
                    href: "https://github.com/Chetanshinde123",
                  },
                  {
                    icon: "💼",
                    label: "LinkedIn",
                    val: "Connect professionally",
                    href: "https://www.linkedin.com/in/chetan-shinde-734b051b8/",
                  },
                  {
                    icon: "📍",
                    label: "Location",
                    val: "Pune, Maharashtra, India",
                    href: null,
                  },
                ].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      ...s.contactLink,
                      borderColor:
                        hoveredContact === i
                          ? "rgba(100,181,246,0.4)"
                          : "rgba(100,181,246,0.1)",
                      transform:
                        hoveredContact === i ? "translateX(6px)" : "none",
                      background:
                        hoveredContact === i
                          ? "rgba(100,181,246,0.04)"
                          : "rgba(255,255,255,0.025)",
                    }}
                    onMouseEnter={() => setHoveredContact(i)}
                    onMouseLeave={() => setHoveredContact(null)}
                    onClick={() => c.href && window.open(c.href)}
                  >
                    <div style={s.contactIcon}>{c.icon}</div>
                    <div>
                      <div
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontWeight: 700,
                          color: "#e0ecff",
                          fontSize: "0.88rem",
                        }}
                      >
                        {c.label}
                      </div>
                      <div style={{ color: "#6b84a8", fontSize: "0.82rem" }}>
                        {c.val}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={s.footer}>
        <div style={{ marginBottom: "0.5rem", fontSize: "1.2rem" }}>
          <span
            style={{
              background: "linear-gradient(135deg, #64b5f6, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Syne',sans-serif",
              fontWeight: 800,
            }}
          >
            CS.
          </span>
        </div>
        <p>© 2025 Chetan Shinde · Data Analyst · Pune, India</p>
        <p style={{ marginTop: "0.3rem", fontSize: "0.78rem" }}>
          Built with React · Designed with ♥
        </p>
      </footer>
    </div>
  );
}
