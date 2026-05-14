/** @format */

// ================= EXPERIENCE =================
// function Experience() {
//   return (
//     <Layout>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="flex flex-col items-center flex-grow px-6 py-20"
//       >
//         <h2 className="text-4xl font-bold tracking-wide mb-10 text-center">
//           Experience
//         </h2>

//         <div className="max-w-3xl space-y-10 text-gray-300">
//           <div>
//             <h3 className="text-xl font-semibold">
//               Data Analyst Intern – Aivariant (May 2025 – Aug 2025)
//             </h3>
//             <ul className="list-disc ml-6 mt-3">
//               <li>
//                 Worked on banking domain datasets to analyze customer and
//                 transaction trends.
//               </li>
//               <li>Designed interactive dashboards in Tableau and Power BI.</li>
//               <li>
//                 Wrote and optimized SQL queries for data extraction, cleaning
//                 and transformation.
//               </li>
//               <li>
//                 Utilized Excel and Power Query improving efficiency by 20%.
//               </li>
//               <li>Supported financial risk analysis decision-making.</li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-xl font-semibold">
//               Full Stack Intern (MERN Stack) – Curious Ecosystem (Jan 2024 – Dec
//               2024)
//             </h3>
//             <ul className="list-disc ml-6 mt-3">
//               <li>
//                 Designed and developed web applications using React, Node.js and
//                 JavaScript.
//               </li>
//               <li>
//                 Optimized MongoDB and MySQL queries reducing load time by 20%.
//               </li>
//               <li>
//                 Achieved 95% on-time feature delivery with bug-free deployments.
//               </li>
//             </ul>
//           </div>
//         </div>
//       </motion.div>
//     </Layout>
//   );
// }

// export default Experience;

/** @format */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "./Layout";
import React from "react";
import Certificate from "../assets/QuickSight.png"; // add your certificate image

// function Experience() {
//   return (
//     <Layout>
//       <section
//         className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80')",
//         }}
//       >
//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-black/70"></div>

//         {/* Experience Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="relative z-10 max-w-2xl w-full bg-gradient-to-b from-gray-900 to-black border border-white/10 p-10 rounded-md shadow-2xl text-white"
//         >
//           {/* Close Button */}
//           <Link
//             to="/"
//             className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
//           >
//             ✕
//           </Link>

//           {/* Title */}
//           <h2 className="text-xl tracking-[0.4em] text-gray-400 mb-4">
//             EXPERIENCE
//           </h2>

//           <div className="w-20 h-[1px] bg-white mb-6"></div>

//           {/* Role */}
//           <h3 className="text-lg md:text-xl tracking-[0.3em] font-semibold mb-8">
//             DATA ANALYST INTERN | MENTORNESS
//           </h3>

//           {/* Points */}
//           <ul className="space-y-5 text-sm text-gray-300 leading-relaxed">
//             <li className="flex gap-3">
//               <span className="text-green-400">✔</span>
//               Conducted COVID-19 analysis using MySQL, processing over 1.69
//               billion records to identify trends in confirmed cases, deaths, and
//               recovery patterns.
//             </li>

//             <li className="flex gap-3">
//               <span className="text-green-400">✔</span>
//               Built a 4-page Power BI dashboard for NREGA data visualizing job
//               participation, budget allocations, and workforce distribution to
//               improve planning insights.
//             </li>
//           </ul>

//           {/* Internship Project Button */}
//           <div className="mt-10 text-center">
//             <a
//               href="#"
//               className="px-6 py-3 border border-white/60 bg-white/10 hover:bg-white hover:text-black transition text-xs tracking-[0.3em]"
//             >
//               SEE INTERNSHIP PROJECTS HERE
//             </a>
//           </div>

//           {/* Certificate */}
//           <div className="mt-12">
//             <img
//               src={Certificate}
//               alt="Internship Certificate"
//               className="rounded-md shadow-lg"
//             />
//           </div>
//         </motion.div>
//       </section>
//     </Layout>
//   );
// }

// export default Experience;

const experiences = [
  {
    role: "DATA ANALYST INTERN | MENTORNESS",
    image: Certificate,
    points: [
      "Conducted COVID-19 data analysis using MySQL on datasets exceeding 1.69B records to identify trends in cases, deaths, and recoveries.",
      "Developed a 4-page Power BI dashboard visualizing NREGA workforce participation and budget allocation across states.",
      "Generated insights that helped understand workforce distribution and planning improvements.",
    ],
  },
  {
    role: "DATA ANALYST INTERN | MENTORNESS",
    image: Certificate,
    points: [
      "Conducted COVID-19 data analysis using MySQL on datasets exceeding 1.69B records to identify trends in cases, deaths, and recoveries.",
      "Developed a 4-page Power BI dashboard visualizing NREGA workforce participation and budget allocation across states.",
      "Generated insights that helped understand workforce distribution and planning improvements.",
    ],
  },
];

function Experience() {
  return (
    <Layout>
      <section
        className="relative min-h-screen bg-cover bg-center py-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-xl tracking-[0.4em] text-gray-300">
              EXPERIENCE
            </h2>

            <Link to="/" className="text-gray-400 hover:text-white text-xl">
              ✕
            </Link>
          </div>

          <div className="w-20 h-[1px] bg-white mb-12"></div>

          {/* Experience Cards */}
          <div className="grid lg:grid-cols-1 mx-auto w-lg gap-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-b from-gray-900 to-black border border-white/10 rounded-md p-6 shadow-xl"
              >
                {/* Role */}
                <h3 className="text-xl font-semibold tracking-[0.3em] text-gray-400 mb-6">
                  {exp.role}
                </h3>

                {/* Certificate Image */}
                <img
                  src={exp.image}
                  alt="Internship Certificate"
                  className="rounded-md mb-6 mx-auto"
                />

                {/* Points */}
                <ul className="text-sm text-gray-300 space-y-3 mb-6">
                  {exp.points.map((point, index) => (
                    <li key={index} className="flex gap-2">
                      <span>♦</span>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <div className="text-center">
                  <button className="px-5 py-2 border border-white/60 bg-white/10 hover:bg-white hover:text-black transition text-xs tracking-[0.3em]">
                    VIEW INTERNSHIP PROJECT
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Experience;
