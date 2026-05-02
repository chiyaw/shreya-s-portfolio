"use client";

import React, { useEffect, useState } from "react";
import SBA from "@/Assets/SBA.png";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPaperPlane } from "@fortawesome/free-svg-icons";

const projects = [
  {
    title: "Real Time Chat App",
    description:
      "Lightweight calculator app built with vanilla JavaScript, HTML, and CSS for simple, responsive calculations",
    tech: ["React.js", "Tailwind CSS", "Javascript", "Vercel"],
    image1: "https://res.cloudinary.com/db3ksjj2j/image/upload/v1753980603/samples/landscapes/girl-urban-view.jpg",
    image2:"https://res.cloudinary.com/db3ksjj2j/image/upload/v1753980615/cld-sample-3.jpg",
    github: "https://github.com/chiyaw/Calculator",
    live: "https://calculator-vzv6.vercel.app/",
    article:""
  },

  {
    title: "E-Commerce App",
    description:
      "Weather application fetching and displaying real-time weather data based on user location.",
    tech: [
      "API",
      "React.js",
      "Tailwind CSS",
      "OpenWeatherMap",
      "Vercel",
      "JavaScript",
    ],
    image1: "https://res.cloudinary.com/db3ksjj2j/image/upload/v1753980605/samples/people/bicycle.jpg",
    image2:"https://res.cloudinary.com/db3ksjj2j/image/upload/v1753980615/cld-sample-2.jpg",
    github: "https://github.com/chiyaw/Weather",
    live: "https://weather-three-inky.vercel.app/",
    article:""
  },

  {
    title: "Bookmark App",
    description:
      "A secure, Google-authenticated bookmark manager built with Next.js App Router and Supabase that allows users to privately save, delete, and view their bookmarks with real-time updates across multiple tabs. No Use of AI in development",
    tech: [
      "Next.js",
      "OAuth",
      "Javascript",
      "TailwindCSS",
      "PostgreSQL",
      "Supabase Realtime",
    ],
    image1: "https://res.cloudinary.com/db3ksjj2j/image/upload/v1774522311/SBA_rbhj3w.png",
      image2:"https://res.cloudinary.com/db3ksjj2j/image/upload/v1774529790/Screenshot_2026-03-26_at_6.26.10_PM_bgiapc.png",
    github: "https://github.com/chiyaw/bookmark-app",
    live: "https://bookmark-app-tawny.vercel.app/",
    article:""
  },
];

export default function Projects() {
  return (
    <section id="projects" className="h- m-8 p-8  text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="gap-100">
          {projects.map((project, index) => (
            <div key={index} className=" flex flex-row  justify-around ">
              
              <div className="flex flex-col ">
                <h3 className="text-3xl font-extrabold">
                  {project.title}
                </h3>
                <p className="flex text-wrap: balance max-w-100 mt-5 ">
                  {project.description}
                </p>
                {/* <div className="italic max-w-100">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="">
                      {tech}
                    </span>
                  ))}
                </div> */}
                <div className="">
                  
                  <a href={project.live} className="" >
                    View Project
                  </a>
                  
                </div>
              </div>
              <div>
              <div>
              <img src={project.image1} alt={project.title} className="object-cover w-100 h-58 rounded-xl rotate-6 hover:rotate-0 duration-400 hover:-translate-y-12 hover:scale-120 transform origin-bottom" />
                </div>
                <div>
                <img src={project.image2} alt={project.title} className="object-cover w-100 h-58 rounded-xl -rotate-12 hover:rotate-0 duration-500 hover:-translate-y-12  hover:scale-120 transform origin-bottom" />
              </div>
              </div>
            </div>
          ))}
        </div>
        </div>
    </section>

    // <div className="w-full h-full bg-white flex flex-row">
    //   <img src='https://res.cloudinary.com/db3ksjj2j/image/upload/v1774522311/SBA_rbhj3w.png' className="object-cover w-100 h-50 rounded-xl rotate-6 hover:rotate-0 duration-400 hover:-translate-y-12 hover:scale-120 transform origin-bottom"/>
    //   <img className="object-cover w-100 h-50 rounded-xl -rotate-12 hover:rotate-0 duration-500 hover:-translate-y-12  hover:scale-120 transform origin-bottom"/>
    //   <img className="object-cover w-100 h-50 rounded-xl rotate-6 hover:rotate-0 duration-500 hover:-translate-y-12 hover:scale-120 transform origin-bottom"/>
    //   <img className="object-cover w-100 h-50 rounded-xl -rotate-12 hover:rotate-0 duration-500 hover:-translate-y-12  hover:scale-120 transform origin-bottom"/>
    // </div>
  );
}
