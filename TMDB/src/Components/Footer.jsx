import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from 'react-router-dom';
const Footer = () => {
  return (
    <footer className="w-full bg-black text-gray-400 py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">
        <h2 className="text-white text-lg font-semibold">MovieDB</h2>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <Link to="/">Home</Link>
          <Link to="/movie/popular">Movies</Link>
          <Link to="/tv/popular">TV Shows</Link>
          <Link to="/feedback">Feedback</Link>
        </div>

        <div className="flex gap-5 text-xl">
          <a
            href="https://github.com/GLOBUS"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://in.linkedin.com/company/globussoft-technology"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://x.com/globussoft"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaTwitter />
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © 2025 MovieDB. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
