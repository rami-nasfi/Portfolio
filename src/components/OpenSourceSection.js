import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { FaCode, FaFolderTree, FaRocket } from "react-icons/fa6";

const projects = [
  {
    name: "Shoploper",
    description:
      "Online store builder for people without coding skills. Manages several stores with their products, categories, orders and customers, with drag-and-drop theme customisation, image upload, JWT authentication and separate admin and staff access.",
    stack: "React, Node.js, Express, MongoDB, Cloudinary",
    code: "https://github.com/rami-nasfi/Shoploper",
    live: "https://shoploper.onrender.com/",
  },
  {
    name: "WinBet",
    description: "Practice project: a betting platform interface with an Express and MongoDB back end, using Redux Toolkit for state management.",
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB",
    code: "https://github.com/rami-nasfi/WinBet",
  },
  {
    name: "Portfolio",
    description: "This website, built with React and published on GitHub Pages.",
    stack: "React, Bootstrap",
    code: "https://github.com/rami-nasfi/Portfolio",
  },
];

function OpenSourceSection() {
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  if (inView && !hasBeenInView) {
    setHasBeenInView(true);
  }

  return (
    <section ref={ref} className={`openSource d-flex flex-row ${hasBeenInView ? "active" : ""}`} id="openSource">
      <div className="text">
        <h1 className="section-title">Projects</h1>
        <div className="projects">
          {projects.map((project) => (
            <div key={project.name}>
              <h4 className="title d-flex gap-3">
                <FaFolderTree />
                {project.name}
              </h4>
              <p className="description">{project.description}</p>
              <p className="description">
                <strong>{project.stack}</strong>
              </p>
              <div className="d-flex gap-2">
                {project.live && (
                  <a className="btn btn-primary btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
                    <FaRocket /> Live app
                  </a>
                )}
                <a className="btn btn-outline-primary btn-sm" href={project.code} target="_blank" rel="noopener noreferrer">
                  <FaCode /> Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OpenSourceSection;
