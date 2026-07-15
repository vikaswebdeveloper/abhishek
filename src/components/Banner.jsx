import React from "react";
import "../styles/banner.css";
import { Link } from "react-router-dom";

const Banner = ({image}) => {
  return (
    <div className="banner">
      <img className="bannerImage" src={image} alt="" />
      <div className="exploreBtn">
        <div className="bannerNav">
          <p className="bannerP">GLOBAL PRODUCTION AND DISTRIBUTION LLP</p>
          <h1 className="bannerH">EXCELLENCE IN JUTE BAGS</h1>
          <button className="explore">
            <Link
              style={{ textDecoration: "none", color: "white" }}
              to={"/product"}
            >
              Explore More
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
