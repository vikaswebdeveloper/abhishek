import React from "react";
import { squareProducts } from "../constants/products";
import "../styles/product.css";

const Product = () => {
  return (
    <section className="product">
      <h1 style={{margin:"2rem"}}>Our Products</h1>
      <div className="products">
        <div className="square">
          {squareProducts.map((i, idx) => (
            <div className={`box${idx}`} key={i.id}>
              <img src={i.image} alt="" />
              <p>{i.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
