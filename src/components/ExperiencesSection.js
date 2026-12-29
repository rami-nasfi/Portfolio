import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { FaBuilding, FaBullhorn, FaShirt } from "react-icons/fa6";

const experiences = [
  { title: "Customer Service", place: "Libici Construction, Abidjan", period: "2025 – Present", Icon: FaBuilding },
  {
    title: "Store Manager, clothing retail",
    place: "Rosace, Sousse",
    period: "Feb 2019 – Sep 2023, team of 10",
    Icon: FaShirt,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbIIk-lToXfrj2DruNyBNYzpgXD4wI2XnEJQ&s",
  },
  {
    title: "Affiliate Marketing",
    place: "MaxBounty, remote",
    period: "Jan 2021 – Apr 2023",
    Icon: FaBullhorn,
    logo: "https://pbs.twimg.com/profile_images/1204480024411328512/2KNZXkur_400x400.jpg",
  },
  {
    title: "Assistant Store Manager, clothing retail",
    place: "ZEN, Gabes",
    period: "Aug 2015 – Feb 2019",
    Icon: FaShirt,
    logo: "https://zenprospect-production.s3.amazonaws.com/uploads/pictures/65d85c8e86935900019c989e/picture",
  },
];

// Shows the company logo, or an icon if there is no logo or it cannot load
function CompanyVisual({ logo, Icon, place }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="company-visual">
      {logo && !failed ? <img src={logo} alt={place} onError={() => setFailed(true)} /> : <Icon aria-hidden="true" />}
    </div>
  );
}

function ExperiencesSection() {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  return (
    <section ref={ref} className={`experiences d-flex flex-row ${inView ? "active" : ""}`} id="experiences">
      <div className="text">
        <h1 className="section-title">Work experiences</h1>
        <div className="experiences-items">
          {experiences.map((item) => (
            <div className="experiences-item" key={item.place}>
              <CompanyVisual {...item} />
              <div>
                <h4>{item.title}</h4>
                <p>{item.place}</p>
                <p>{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperiencesSection;
