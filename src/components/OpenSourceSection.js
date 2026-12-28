import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { FaCode, FaFolderTree, FaRocket } from "react-icons/fa6";

const projects = [
  {
    name: "Shoploper",
    description:
      "Online store platform for African sellers. Customers order without an account and pay on delivery or by mobile money. Merchants manage several stores with products, stock, orders, offers, delivery areas and a team with separate rights. It also has visitor and sales statistics, and a design page with three themes and a live preview. The API has automated tests.",
    images: [
      { src: "shoploper-overview.jpg", alt: "Shoploper store overview with demo data" },
      { src: "shoploper-shop.jpg", alt: "Product page of a Shoploper store with demo data" },
    ],
    stack: "React, Sass, Node.js, Express, MongoDB, Cloudinary, Jest",
    code: "https://github.com/rami-nasfi/Shoploper",
    live: "https://shoploper.onrender.com/",
  },
  {
    name: "WinBet",
    description: "Practice project: a betting platform interface with an Express and MongoDB back end, using Redux Toolkit for state management.",
    images: [{ src: "winbet.jpg", alt: "WinBet home page" }],
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB",
    code: "https://github.com/rami-nasfi/WinBet",
  },
  {
    name: "Portfolio",
    description: "This website, built with React and published on GitHub Pages.",
    images: [{ src: "portfolio.jpg", alt: "Portfolio home page" }],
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
            <div key={project.name} className={project.images.length > 1 ? "project-featured" : ""}>
              <div className="project-images">
                {project.images.map((image) => (
                  <img key={image.src} src={`${process.env.PUBLIC_URL}/images/${image.src}`} alt={image.alt} loading="lazy" />
                ))}
              </div>
              <h4 className="title d-flex gap-3">
                <FaFolderTree />
                {project.name}
              </h4>
              {project.live && <small className="text-body-secondary mb-2">Screenshots with demo data</small>}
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
