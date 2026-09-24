import React from "react";
import "../styles/home.css";
import { giftAndDesigner, officeAndLaptop, goldenArtTotes, sideBags } from "../constants/catalogueByCategory";
import ImageCollege from "../components/ImageCollege";
import heroImage from "../constants/images/IMG-20250123-WA0015.jpg";
import statementImage from "../constants/images/IMG-20250123-WA0016.jpg";

const Home = () => {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Jute bags / made with intention</p>
          <h1>Good design<br /><em>goes places.</em></h1>
          <p>Reusable totes with a natural soul and a distinctly original point of view.</p>
          <a className="home-link" href="/product">View the collection <span>↗</span></a>
        </div>
        <div className="home-hero__image">
          <img src={heroImage} alt="Featured jute tote bag from the collection" />
          <span className="hero-stamp"><b>Carry</b><br />better</span>
        </div>
      </section>

      <section className="home-statement">
        <div className="home-statement__copy">
          <p className="eyebrow">The collection</p>
          <h2>Not just a bag.<br />A daily <em>ritual.</em></h2>
          <p>From expressive gifting to dependable workday carry, every style is made to be used, reused and remembered.</p>
        </div>
        <figure className="home-statement__image">
          <img src={statementImage} alt="Jute tote bag from the everyday collection" />
          <figcaption>Natural texture / considered detail</figcaption>
        </figure>
      </section>

      <section className="home-category home-category--warm">
        <div className="home-category__intro"><p className="eyebrow">01 / Gift & designer</p><h2>Colour that<br /><em>travels.</em></h2><a href="/product">Explore gift bags ↗</a></div>
        <ImageCollege products={giftAndDesigner.slice(0, 4)} showLabels={false} />
      </section>
      <section className="home-category home-category--light">
        <ImageCollege products={officeAndLaptop.slice(0, 4)} showLabels={false} />
        <div className="home-category__intro"><p className="eyebrow">02 / Office & laptop</p><h2>Work, with<br /><em>good taste.</em></h2><a href="/product">Explore office bags ↗</a></div>
      </section>
      <section className="home-category home-category--dark">
        <div className="home-category__intro"><p className="eyebrow">03 / Black & gold art</p><h2>Carry a<br /><em>conversation.</em></h2><a href="/product">Explore art bags ↗</a></div>
        <ImageCollege products={[...goldenArtTotes, sideBags[0]]} showLabels={false} />
      </section>

      <section className="home-footer-cta"><p className="eyebrow">The full catalogue</p><h2>Find the one<br />you&apos;ll reach for.</h2><a className="home-link" href="/product">See all 37 designs <span>↗</span></a></section>
    </main>
  );
};

export default Home;
