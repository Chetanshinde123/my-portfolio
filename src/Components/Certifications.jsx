/** @format */

// /** @format */
// import { motion } from "framer-motion";
// import React from "react";
// import Layout from "./Layout";
// import { Link } from "react-router-dom";
// import QuickSight from "../assets/QuickSight.png";

// function Certifications() {
//   const certs = [
//     {
//       name: "ExcelR Data Analytics - July 2025",
//       image:
//         "https://excelrcom.b-cdn.net/assets/media/general/excelr-logo-new.png",
//       link: "https://drive.google.com/file/d/1qcrNJMRBBsFbxgVMj2NZYGq6q-mjBg-E/view",
//       points: [
//         "Data Cleaning & Transformation",
//         "Power BI Dashboard Development",
//         "SQL for Data Analysis",
//         "Real-world Business Case Studies",
//       ],
//     },
//     {
//       name: "Amazon QuickSight",
//       image: QuickSight,
//       link: "https://drive.google.com/file/d/1hThMtpp5nwk3N62W5rH8RxMSaSem4xDh/view",
//       points: [
//         "Cloud-based Data Visualization",
//         "Interactive Dashboards",
//         "SPICE Engine Optimization",
//         "Data Storytelling",
//       ],
//     },
//     {
//       name: "Deloitte Data Analytics",
//       image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg",
//       link: "https://api.badgr.io/public/assertions/J8Bw9BkWSg6yeNJL35G-ZQ",
//       points: [
//         "Business Insights Generation",
//         "Risk Analysis Techniques",
//         "Client Data Reporting",
//         "Excel & Analytical Thinking",
//       ],
//     },
//     {
//       name: "Gen AI Data Analyst - Microsoft",
//       image:
//         "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
//       link: "https://coursera.org/share/37cd50e8c3d502ed820e2f65667b9f15",
//       points: [
//         "AI-powered Data Analysis",
//         "Prompt Engineering Basics",
//         "Automation using AI",
//         "Data-driven Decision Making",
//       ],
//     },
//     {
//       name: "SQL (HackerRank)",
//       image:
//         "https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png",
//       link: "https://www.hackerrank.com/certificates/481b37116d00",
//       points: [
//         "Complex Joins",
//         "Window Functions",
//         "Query Optimization",
//         "Advanced Aggregations",
//       ],
//     },
//     {
//       name: "Python",
//       image:
//         "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
//       link: "https://drive.google.com/file/d/1lAehcnB1ElAlBj1OYF_6j2xeYlAYVX5f/view",
//       points: [
//         "Data Analysis using Pandas",
//         "Automation Scripts",
//         "OOP Concepts",
//         "API Integration",
//       ],
//     },
//   ];

//   return (
//     <Layout>
//       <section
//         className="relative min-h-screen w-full bg-cover bg-center flex items-center justify-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80')",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/80" />

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="relative z-10 px-6 py-20 text-white"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 tracking-wide">
//             Certifications
//           </h2>

//           <div className="text-center mb-12">
//             <Link
//               to="/"
//               className="px-4 py-2 border border-white/70 bg-white/10 hover:bg-white hover:text-black transition duration-300 text-sm tracking-wider"
//             >
//               ← Back to Home
//             </Link>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl">
//             {certs.map((cert, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05 }}
//                 className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300"
//               >
//                 <div className="flex justify-center mb-4">
//                   <img
//                     src={cert.image}
//                     alt={cert.name}
//                     className="h-16 object-contain"
//                   />
//                 </div>

//                 <h3 className="text-lg font-semibold text-center mb-4">
//                   {cert.name}
//                 </h3>

//                 <ul className="text-sm text-gray-300 space-y-2 mb-6 list-disc list-inside">
//                   {cert.points.map((point, index) => (
//                     <li key={index}>{point}</li>
//                   ))}
//                 </ul>

//                 <div className="text-center">
//                   <a
//                     href={cert.link}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="px-4 py-2 border border-white/70 bg-white/10 hover:bg-white hover:text-black transition duration-300 text-sm tracking-wider"
//                   >
//                     View Certificate
//                   </a>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </section>
//     </Layout>
//   );
// }

// export default Certifications;

/** @format */
import { motion } from "framer-motion";
import React from "react";
import Layout from "./Layout";
import { Link } from "react-router-dom";
import QuickSight from "../assets/QuickSight.png";

function Certifications() {
  const certs = [
    {
      name: "ExcelR Data Analytics - July 2025",
      image:
        "https://excelrcom.b-cdn.net/assets/media/general/excelr-logo-new.png",
      link: "https://drive.google.com/file/d/1qcrNJMRBBsFbxgVMj2NZYGq6q-mjBg-E/view",
      points: [
        "Data Cleaning & Transformation",
        "Power BI Dashboard Development",
        "SQL for Data Analysis",
        "Real-world Business Case Studies",
      ],
    },
    {
      name: "Amazon QuickSight",
      image: QuickSight,
      link: "https://drive.google.com/file/d/1hThMtpp5nwk3N62W5rH8RxMSaSem4xDh/view",
      points: [
        "Cloud-based Data Visualization",
        "Interactive Dashboards",
        "SPICE Engine Optimization",
        "Data Storytelling",
      ],
    },
    {
      name: "Deloitte Data Analytics",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg",
      link: "https://api.badgr.io/public/assertions/J8Bw9BkWSg6yeNJL35G-ZQ",
      points: [
        "Business Insights Generation",
        "Risk Analysis Techniques",
        "Client Data Reporting",
        "Excel & Analytical Thinking",
      ],
    },
    {
      name: "Gen AI Data Analyst - Microsoft",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      link: "https://coursera.org/share/37cd50e8c3d502ed820e2f65667b9f15",
      points: [
        "AI-powered Data Analysis",
        "Prompt Engineering Basics",
        "Automation using AI",
        "Data-driven Decision Making",
      ],
    },
    {
      name: "SQL (HackerRank)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png",
      link: "https://www.hackerrank.com/certificates/481b37116d00",
      points: [
        "Complex Joins",
        "Window Functions",
        "Query Optimization",
        "Advanced Aggregations",
      ],
    },
    {
      name: "Python",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
      link: "https://drive.google.com/file/d/1lAehcnB1ElAlBj1OYF_6j2xeYlAYVX5f/view",
      points: [
        "Data Analysis using Pandas",
        "Automation Scripts",
        "OOP Concepts",
        "API Integration",
      ],
    },
  ];

  return (
    <Layout>
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center py-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl w-full bg-gradient-to-b from-gray-900 to-black border border-white/10 p-10 rounded-md shadow-2xl text-white"
        >
          {/* Close Button */}
          <Link
            to="/"
            className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
          >
            ✕
          </Link>

          {/* Title */}
          <h2 className="text-xl tracking-[0.4em] text-gray-400 mb-4">
            CERTIFICATIONS
          </h2>

          <div className="w-20 h-[1px] bg-white mb-10"></div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {certs.map((cert, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6"
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="h-14 object-contain"
                  />
                </div>

                <h3 className="text-md font-semibold text-center mb-4">
                  {cert.name}
                </h3>

                <ul className="text-sm text-gray-300 space-y-2 mb-6 list-disc list-inside">
                  {cert.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="text-center">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-white/70 bg-white/10 hover:bg-white hover:text-black transition duration-300 text-xs tracking-[0.2em]"
                  >
                    VIEW CERTIFICATE
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}

export default Certifications;
