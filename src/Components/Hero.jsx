/** @format */

import { motion } from "framer-motion";
import React from "react";
import Layout from "./Layout"; // Make sure path is correct
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Hero() {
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

export default Hero;
