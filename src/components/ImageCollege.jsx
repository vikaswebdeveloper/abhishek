import React from "react";
import "../styles/imageCollege.css";

const ImageCollege = ({ products, showLabels = true }) => {
  return (
    <div className={`gallery gallery--count-${products.length}`}>
      {products[0] && (
        <div className="product product1">
          <img src={products[0].image} alt="" />
          {showLabels && <p>{products[0].name}</p>}
        </div>
      )}
      {products[1] && (
        <div className="product product2">
          <img src={products[1].image} alt="" />
          {showLabels && <p>{products[1].name}</p>}
        </div>
      )}
      {products[2] && (
        <div className="product product3">
          <img src={products[2].image} alt="" />
          {showLabels && <p>{products[2].name}</p>}
        </div>
      )}
      {products[3] && (
        <div className="product product4">
          <img src={products[3].image} alt="" />
          {showLabels && <p>{products[3].name}</p>}
        </div>
      )}
      {products[4] && (
        <div className="product product5">
          <img src={products[4].image} alt="" />
          {showLabels && <p>{products[4].name}</p>}
        </div>
      )}
      {products[5] && (
        <div className="product product6">
          <img src={products[5].image} alt="" />
          {showLabels && <p>{products[5].name}</p>}
        </div>
      )}
    </div>
  );
};

export default ImageCollege;
