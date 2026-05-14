/** @format */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "./Layout";
import React from "react";
import ExcelProject from "../assets/QuickSight.png";
import PowerBIProject from "../assets/QuickSight.png";
import SQLProject from "../assets/QuickSight.png";

// function Projects() {
//   return (
//     <Layout>
//       <section
//         className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80')",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/70"></div>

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

//           {/* Section Title */}
//           <h2 className="text-sm tracking-[0.4em] text-gray-400 mb-4">
//             MY PROJECTS
//           </h2>

//           <div className="w-28 h-[1px] bg-white mb-8"></div>

//           {/* ---------------- EXCEL PROJECT ---------------- */}

//           <h3 className="text-xl tracking-[0.4em] text-gray-300 mb-6">EXCEL</h3>

//           <div className="mb-6">
//             <img
//               src={ExcelProject}
//               alt="Excel Sales Finance Analysis"
//               className="rounded-md shadow-lg"
//             />
//           </div>

//           <h3 className="text-lg md:text-xl tracking-[0.3em] font-semibold mb-6">
//             SALES & FINANCE ANALYTICS | EXCEL
//           </h3>

//           <ul className="space-y-4 text-sm text-gray-300 leading-relaxed mb-8">
//             <li className="flex gap-3">
//               <span>♦</span>
//               Created a detailed P&L report analyzing $598.9M in annual sales to
//               identify performance trends and revenue contribution across
//               regions.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Identified a 9.2% gap between target and actual sales using
//               advanced Excel functions, pivot tables, and financial metrics.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Analyzed freight costs and seasonal sales trends, discovering that
//               Q4 contributed nearly 30% of total yearly revenue.
//             </li>
//           </ul>

//           {/* ---------------- POWER BI PROJECT ---------------- */}

//           <h3 className="text-xl tracking-[0.4em] text-gray-300 mb-6">
//             POWER BI
//           </h3>

//           <div className="mb-6">
//             <img
//               src={PowerBIProject}
//               alt="NREGA Dashboard"
//               className="rounded-md shadow-lg"
//             />
//           </div>

//           <h3 className="text-lg md:text-xl tracking-[0.3em] font-semibold mb-6">
//             NREGA WORKFORCE DASHBOARD | POWER BI
//           </h3>

//           <ul className="space-y-4 text-sm text-gray-300 leading-relaxed mb-8">
//             <li className="flex gap-3">
//               <span>♦</span>
//               Developed a 4-page interactive Power BI dashboard analyzing
//               workforce participation in the NREGA employment program.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Visualized job distribution, budget allocation, and worker
//               engagement across multiple Indian states.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Enabled stakeholders to monitor workforce trends and improve
//               resource allocation decisions.
//             </li>
//           </ul>

//           {/* ---------------- SQL PROJECT ---------------- */}

//           <h3 className="text-sm tracking-[0.4em] text-gray-300 mb-6">SQL</h3>

//           <div className="mb-6">
//             <img
//               src={SQLProject}
//               alt="COVID SQL Analysis"
//               className="rounded-md shadow-lg"
//             />
//           </div>

//           <h3 className="text-lg md:text-xl tracking-[0.3em] font-semibold mb-6">
//             COVID-19 GLOBAL DATA ANALYSIS | SQL
//           </h3>

//           <ul className="space-y-4 text-sm text-gray-300 leading-relaxed mb-8">
//             <li className="flex gap-3">
//               <span>♦</span>
//               Performed large-scale SQL analysis on global COVID-19 datasets
//               containing over 1.69 billion records.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Used joins, aggregations, and window functions to analyze case
//               growth, mortality rates, and recovery trends.
//             </li>

//             <li className="flex gap-3">
//               <span>♦</span>
//               Generated country-level insights identifying the U.S. as the most
//               impacted region and India as a leader in recovery trends.
//             </li>
//           </ul>

//           {/* Button */}
//           <div className="mt-6 text-center">
//             <a
//               href="#"
//               className="px-6 py-3 border border-white/60 bg-white/10 hover:bg-white hover:text-black transition text-xs tracking-[0.3em]"
//             >
//               VIEW PROJECT
//             </a>
//           </div>
//         </motion.div>
//       </section>
//     </Layout>
//   );
// }

// export default Projects;

const projects = [
  {
    category: "EXCEL",
    image: ExcelProject,
    title: "SALES & FINANCE ANALYTICS | EXCEL",
    points: [
      "Created a detailed P&L report analyzing $598.9M annual sales and identified a 9.2% gap between target and actual sales.",
      "Used Pivot Tables, Power Query, and advanced Excel formulas for financial analysis.",
      "Identified Q4 seasonal sales contributing nearly 30% of yearly revenue.",
    ],
  },
  {
    category: "POWER BI",
    image: PowerBIProject,
    title: "NREGA WORKFORCE DASHBOARD | POWER BI",
    points: [
      "Built a 4-page interactive dashboard analyzing workforce participation in the NREGA program.",
      "Visualized employment distribution, budget allocation, and workforce trends.",
      "Improved insights for better government resource planning.",
    ],
  },
  {
    category: "SQL",
    image: SQLProject,
    title: "COVID-19 GLOBAL DATA ANALYSIS | SQL",
    points: [
      "Analyzed global COVID-19 dataset containing 1.69B+ records using MySQL.",
      "Used joins, aggregations, and window functions to study case growth and mortality rates.",
      "Generated country-level insights highlighting the most impacted regions.",
    ],
  },
  {
    category: "POWER BI",
    image: PowerBIProject,
    title: "NREGA WORKFORCE DASHBOARD | POWER BI",
    points: [
      "Built a 4-page interactive dashboard analyzing workforce participation in the NREGA program.",
      "Visualized employment distribution, budget allocation, and workforce trends.",
      "Improved insights for better government resource planning.",
    ],
  },
];

function Projects() {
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
              MY PROJECTS
            </h2>

            <Link to="/" className="text-gray-400 hover:text-white text-xl">
              ✕
            </Link>
          </div>

          <div className="w-20 h-[1px] bg-white mb-12"></div>

          {/* Project Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-1 mx-auto w-lg gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-b from-gray-900 to-black border border-white/10 rounded-md p-6 shadow-xl"
              >
                {/* Category */}
                <h3 className="text-xl font-semibold tracking-[0.3em] text-gray-400 mb-4">
                  {project.category}
                </h3>

                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-md mb-6 mx-auto"
                />

                {/* Title */}
                <h3 className="text-sm tracking-[0.2em] font-semibold mb-4">
                  {project.title}
                </h3>

                {/* Points */}
                <ul className="text-sm text-gray-300 space-y-3 mb-6">
                  {project.points.map((point, index) => (
                    <li key={index} className="flex gap-2">
                      <span>♦</span>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <div className="text-center">
                  <button className="px-5 py-2 border border-white/60 bg-white/10 hover:bg-white hover:text-black transition text-xs tracking-[0.3em]">
                    VIEW PROJECT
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

export default Projects;
