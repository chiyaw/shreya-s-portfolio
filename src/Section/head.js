"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import logo from "../Assets/logo.png";

export default function Sidebar() {
  return (
    <aside
      className="sticky top-0 flex h-screen w-32 shrink-0 flex-col items-center  bg-white px-3 py-12 mx-8"
      aria-label="Site navigation"
    >
      <div className="shrink-0">
        <img src={logo.src} alt="logo" className="h-10 w-10" />
      </div>

      <nav className="flex min-h-0 min-w-0 flex-1 items-center justify-center py-6">
        <div className="-rotate-90 flex flex-row items-center gap-6 whitespace-nowrap text-xl font-semibold text-gray-700">
          
          <a href="#hero" className="hover:line-through">
          Contact
          </a>
          <a href="#" className="hover:line-through">
            Projects
          </a>
          <a href="#" className="hover:line-through">
          Home
          </a>
        </div>
      </nav>

      <div className="flex shrink-0 flex-col items-center gap-6 text-2xl text-gray-600">
        <FontAwesomeIcon icon={faEnvelope} />
        <FontAwesomeIcon icon={faGithub} />
        <FontAwesomeIcon icon={faLinkedin} />
      </div>
    </aside>
  );
}
