/** @format */
import React from "react";
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {children}
      <footer className="py-6 text-center text-sm tracking-wider border-t border-white/20">
        © 2026 Chetan Shinde
      </footer>
    </div>
  );
}
