import React from "react";
import { about } from "../constants/about";
import "../styles/about.css";
import Banner from "../components/Banner";
import image from "../constants/images/IMG-20250123-WA0016.jpg";

const About = () => {
  return (
    <>
      <section className="bigCard">
        <Banner image={image} />
      </section>

      <div className="about">
        <h1>Who We Are?</h1>
        {about.map((i) => (
          <ui style={{width:"70%", fontSize:'1.5rem'}}>{i}</ui>
        ))}
      </div>
    </>
  );
};

export default About;
