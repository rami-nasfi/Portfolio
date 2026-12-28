import React from "react";
import { useInView } from "react-intersection-observer";


function ExperiencesSection() {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  return (
    <section ref={ref} className={`experiences d-flex flex-row ${inView ? "active" : ""}`} id="experiences">
      <div className="text">
        <h1 className="section-title">Work experiences</h1>
        <div className="experiences-items">
          <div className="experiences-item">
            <div>
              <h4>Technical Manager</h4>
              <p>Aluminium joinery</p>
              <p>Current position</p>
            </div>
          </div>
          <div className="experiences-item">
            <div>
              <h4>Store Manager, clothing retail</h4>
              <p>Rosace, Sousse</p>
              <p>Feb 2019 – Sep 2023, team of 10</p>
            </div>
          </div>
          <div className="experiences-item">
            <div>
              <h4>Affiliate Marketing</h4>
              <p>MaxBounty, remote</p>
              <p>Jan 2021 – Apr 2023</p>
            </div>
          </div>
          <div className="experiences-item">
            <div>
              <h4>Assistant Store Manager, clothing retail</h4>
              <p>ZEN, Gabes</p>
              <p>Aug 2015 – Feb 2019</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperiencesSection;
