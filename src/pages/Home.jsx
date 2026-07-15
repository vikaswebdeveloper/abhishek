import React from "react";
import "../styles/home.css";
import Banner from "../components/Banner";
import { group1 } from "../constants/group1.js";
import { group2 } from "../constants/group2.js";
import { group3 } from "../constants/group3.js";
import { group4 } from "../constants/group4.js";
import { group5 } from "../constants/group5.js";
import { group6 } from "../constants/group6.js";
import { group7 } from "../constants/group7.js";
import { group8 } from "../constants/group8.js";
import { group9 } from "../constants/group9.js";
import { group10 } from "../constants/group10.js";
import { group11 } from "../constants/group11.js";
import { group12 } from "../constants/group12.js";
import ImageCollege from "../components/ImageCollege";
import image from "../constants/images/IMG-20250123-WA0015.jpg";
import WideImageCollege from "../components/WideImageCollege.jsx";

const Home = () => {
  return (
    <>
      <main>
        <section className="bigCard">
          <Banner image={image} />
        </section>
        <h1 style={{width:'100%', marginTop:"1rem", fontSize:"4rem", textAlign:"center"}}>Top Selling Products</h1>
        <blockquote className="otro-blockquote">
          <span>Gift & Designer Bags</span>
          These jute bags showcase a blend of eco-friendly craftsmanship and
          vibrant design. Each piece features colorful patterns, sturdy handles,
          and artistic detailing—perfect for adding a touch of sustainable style
          to everyday use.
        </blockquote>

        <section
          style={{
            margin: "2rem 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageCollege products={group2} />
        </section>
        <blockquote className="otro-blockquote">
          <span>Office & Laptop Bags</span>
          These jute office bags combine durability with understated elegance.
          Each design features natural textures and practical compartments—ideal
          for professionals who value eco-friendly style and functionality in
          their daily carry.
        </blockquote>

        <section
          style={{
            margin: "2rem 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageCollege products={group3} />
        </section>
        <blockquote className="otro-blockquote">
          <span>Dark, Elegance Gold Art</span>
          These black jute bags exude a refined, artistic charm with golden
          prints that blend tradition and modern style. Each design—mandala,
          Pisces symbol, and peacock motif—adds a touch of elegance and cultural
          flair, making them perfect for eco-conscious fashion lovers.
        </blockquote>

        <section
          style={{
            margin: "2rem 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageCollege products={group8} />
        </section>
      </main>
    </>
  );
};

export default Home;
