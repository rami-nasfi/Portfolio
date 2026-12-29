import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { FaFolderTree } from "react-icons/fa6";

function EducationSection() {
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true, // Ensure the observer only triggers once
  });
  if (inView && !hasBeenInView) {
    setHasBeenInView(true);
  }
  return (
    <section ref={ref} className={`education d-flex flex-row ${hasBeenInView ? "active" : ""}`}>
      <div className="text">
        <h1 className="section-title">Education</h1>
        <div className="education-item">
          <div>
            <div>
              <img src={`${process.env.PUBLIC_URL}/images/iset-sfax.png`} alt="ISET Sfax logo" />
            </div>
            <div>
              <h4 className="speciality">Master's, first year only, Information Systems and Network Development</h4>
              <h5 className="university">Higher Institute of Technological Studies of Sfax (ISET Sfax)</h5>
              <h5 className="period">2024 – 2025</h5>
            </div>
          </div>
        </div>
        <div className="education-item">
          <div>
            <div>
              <FaFolderTree aria-hidden="true" size={60} style={{ width: 100 }} />
            </div>
            <div>
              <h4 className="speciality">First year of Computer Science Engineering</h4>
              <h5 className="university">ESSAT private school, Gabes</h5>
              <h5 className="period">2016 – 2017</h5>
            </div>
          </div>
        </div>
        <div className="education-item">
          <div>
            <div>
              <img src={`${process.env.PUBLIC_URL}/images/isg-gabes.png`} alt="ISG Gabes logo" />
            </div>
            <div>
              <h4 className="speciality">Bachelor's Degree in Applied Computer Science for Management</h4>
              <h5 className="university">Higher Institute of Management of Gabes (ISG Gabes)</h5>
              <h5 className="period">2010 – 2015</h5>
            </div>
          </div>
        </div>
        <div className="education-item">
          <div>
            <div>
              <img src="https://www.ecoles.com.tn/sites/default/files/ecole-secondaire/logo/logo_%20abou_elkassem_echebbi.jpg" alt="" />
            </div>
            <div>
              <h4 className="speciality">High School Diploma, Technical Sciences</h4>
              <h5 className="university">Chebbi Secondary School</h5>
              <h5 className="period">2006 – 2010</h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
