import React from "react";
import "../styles/wideImageCollege.css";

const WideImageCollege = ({ products }) => {
  return (
    <div className="gallery">
      <div className="wideProduct wideProduct1">
        <img src={products[0].image} alt="" />
      </div>
      <div className="wideProduct wideProduct2">
        <img src={products[1].image} alt="" />
      </div>
    </div>
  );
};

export default WideImageCollege;
