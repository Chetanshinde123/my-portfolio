/** @format */

// /** @format */

// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
// import Projects from "./Components/Projects";

// // ================= LAYOUT WRAPPER =================
// function Layout({ children }) {
//   return (
//     <div className="min-h-screen bg-black text-white flex flex-col">
//       {children}
//       <footer className="py-6 text-center text-sm tracking-wider border-t border-white/20">
//         © 2026 Chetan Shinde
//       </footer>
//     </div>
//   );
// }

// // ================= HOME (HERO PAGE) =================
// function Home() {
//   const navItems = [
//     { name: "About", path: "/about" },
//     { name: "Projects", path: "/projects" },
//     { name: "Experience", path: "/experience" },
//     { name: "Certifications", path: "/certifications" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <Layout>
//       <section
//         className="relative h-screen w-full bg-cover bg-center flex flex-col items-center justify-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80')",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/70" />

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="relative z-10 text-center px-6"
//         >
//           <div className="w-24 h-px bg-white mx-auto mb-6 opacity-70" />

//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest">
//             HI, I AM CHETAN SHINDE
//           </h1>

//           <p className="mt-6 text-sm md:text-base tracking-wider text-gray-300 max-w-2xl mx-auto">
//             Data Analyst | React Developer | SQL Enthusiast transforming raw
//             data into meaningful insights.
//           </p>

//           <div className="w-24 h-px bg-white mx-auto mt-8 opacity-70" />

//           <div className="mt-12 flex flex-wrap justify-center gap-4">
//             {navItems.map((item, index) => (
//               <Link
//                 key={index}
//                 to={item.path}
//                 className="px-6 py-3 border border-white/70 bg-white/10 hover:bg-white hover:text-black transition duration-300 tracking-wider text-sm"
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </div>

//           <div className="flex justify-center gap-6 mt-12 text-xl opacity-80">
//             <a href="#">
//               <FaLinkedin />
//             </a>
//             <a href="#">
//               <FaGithub />
//             </a>
//             <a href="mailto:youremail@example.com">
//               <FaEnvelope />
//             </a>
//           </div>
//         </motion.div>
//       </section>
//     </Layout>
//   );
// }

// // ================= GENERIC PAGE TEMPLATE =================
// function PageTemplate({ title }) {
//   return (
//     <Layout>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="flex flex-col items-center justify-center flex-grow text-center px-6"
//       >
//         <h2 className="text-4xl font-bold tracking-wide mb-6">{title}</h2>
//         <p className="text-gray-300 max-w-xl">
//           This is the {title} page. Only this section is visible because we are
//           using React Router.
//         </p>

//         <Link
//           to="/"
//           className="mt-8 px-6 py-3 border border-white hover:bg-white hover:text-black transition"
//         >
//           Back Home
//         </Link>
//       </motion.div>
//     </Layout>
//   );
// }

// // ================= MAIN APP =================
// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<PageTemplate title="About" />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route
//           path="/experience"
//           element={<PageTemplate title="Experience" />}
//         />
//         <Route
//           path="/certifications"
//           element={<PageTemplate title="Certifications" />}
//         />
//         <Route path="/contact" element={<PageTemplate title="Contact" />} />
//       </Routes>
//     </Router>
//   );
// }

/** @format */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Projects from "./Components/Projects";
import Certifications from "./Components/Certifications";
import Hero from "./Components/Hero";
import Experience from "./Components/Experience";
import Chetan_portfolio from "./assets/chetan_portfolio";

// ================= LAYOUT WRAPPER =================
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {children}
      <footer className="py-6 text-center text-sm tracking-wider border-t border-white/20">
        © 2026 Chetan Shinde
      </footer>
    </div>
  );
}

// ================= HOME (HERO PAGE) =================
function Home() {
  const navItems = [
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Certifications", path: "/certifications" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <Layout>
      <section
        className="relative h-screen w-full bg-cover bg-center flex flex-col items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <div className="w-24 h-px bg-white mx-auto mb-6 opacity-70" />

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest">
            HI, I AM CHETAN SHINDE
          </h1>

          <p className="mt-6 text-sm md:text-base tracking-wider text-gray-300 max-w-2xl mx-auto">
            Data Analyst | React Developer | SQL Enthusiast transforming raw
            data into meaningful insights.
          </p>

          <div className="w-24 h-px bg-white mx-auto mt-8 opacity-70" />

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="px-6 py-3 border border-white/70 bg-white/10 hover:bg-white hover:text-black transition duration-300 tracking-wider text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex justify-center gap-6 mt-12 text-xl opacity-80">
            <a
              href="https://www.linkedin.com/in/chetan-shinde-734b051b8/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Chetanshinde123"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
            <a href="mailto:shindechetan3408@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}

// ================= ABOUT =================
function About() {
  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center flex-grow text-center px-6 py-20"
      >
        <h2 className="text-4xl font-bold tracking-wide mb-6">About</h2>
        <p className="text-gray-300 max-w-3xl mb-8">
          Detail-oriented and results-driven Analyst with a background in
          Python, SQL, Excel, AWS QuickSight and Data Visualization. Proficient
          in Exploratory Data Analysis (EDA) and building dashboards using tools
          like Tableau and Power BI. Strong foundation in statistics and
          business intelligence, with a passion for transforming raw data into
          actionable insights.
        </p>

        <h3 className="text-2xl font-semibold mb-4">Education</h3>
        <div className="text-gray-300 space-y-4">
          <div>
            <p className="font-semibold">Bachelors of Engineering</p>
            <p>
              Dhole Patil College of Engineering | CGPA: 7.59 | Jul 2019 – Jul
              2023
            </p>
          </div>
          <div>
            <p className="font-semibold">Higher Secondary</p>
            <p>S.V. Union Jr. College | Mar 2018 – Mar 2019</p>
          </div>
          <div>
            <p className="font-semibold">Secondary School</p>
            <p>Anjali English School | Jun 2016 – May 2017</p>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}

// ================= CERTIFICATIONS =================

// ================= CONTACT =================
function Contact() {
  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center flex-grow text-center px-6 py-20"
      >
        <h2 className="text-4xl font-bold tracking-wide mb-6">Contact</h2>
        <p className="text-gray-300">Email: shindechetan3408@gmail.com</p>
        <p className="text-gray-300">Phone: 8530046165</p>
        <p className="text-gray-300">Location: Pune</p>
      </motion.div>
    </Layout>
  );
}

// ================= MAIN APP =================
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Chetan_portfolio />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </Router>
  );
}
