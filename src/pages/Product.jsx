import React, { useMemo, useState } from "react";
import { allCatalogueProducts, catalogueCategories } from "../constants/catalogueByCategory";
import "../styles/product.css";

const categories = [
  { id: "all", label: "All totes", description: "The complete collection" },
  ...catalogueCategories,
];
const catalogueProducts = allCatalogueProducts;

const Product = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const featuredProduct = catalogueProducts.find((product) => product.category === "gift");
  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return catalogueProducts.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.id}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <main className="product-page">
      <section className="catalogue-hero">
        <div className="catalogue-hero__copy">
          <p className="eyebrow">Global Production & Distribution / 2025</p>
          <h1>Carry a little more character.</h1>
          <p className="hero-summary">
            Thoughtful jute tote bags made for gifting, working, shopping and all the places your day takes you.
          </p>
          <a className="button button--dark" href="#catalogue">Explore the range <span>↘</span></a>
        </div>
        <div className="catalogue-hero__image">
          <img src={featuredProduct.image} alt={featuredProduct.name} />
          <div className="image-note"><span>Featured collection</span><strong>Gift & designer totes</strong></div>
        </div>
      </section>

      <section className="catalogue-intro" id="catalogue">
        <div>
          <p className="eyebrow">Browse the catalogue</p>
          <h2>Made to be carried.</h2>
        </div>
        <p>Natural textures, expressive prints and practical shapes come together in a collection designed for everyday movement and thoughtful gifting.</p>
      </section>

      <section className="catalogue-controls" aria-label="Product filters">
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              className={activeCategory === category.id ? "category-tab active" : "category-tab"}
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>
        <label className="search-box">
          <span>Search</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Find a product"
            aria-label="Search products"
          />
          <b>⌕</b>
        </label>
      </section>

      <section className="product-grid" aria-live="polite">
        {filteredProducts.map((product, index) => (
          <article className="product-card" key={`${product.category}-${product.id}-${index}`}>
            <div className="product-card__image">
              <span>{product.name}</span>
              <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <div className="product-card__details">
              <p>{categories.find((category) => category.id === product.category)?.label}</p>
              <h3>{product.name}</h3>
              <a href="/contact">Enquire <span>↗</span></a>
            </div>
          </article>
        ))}
      </section>

      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <h3>No products found.</h3>
          <p>Try a different search term or browse all products.</p>
        </div>
      )}

      <section className="catalogue-cta">
        <div>
          <p className="eyebrow">Planning a collection?</p>
          <h2>Let&apos;s make it yours.</h2>
        </div>
        <a className="button button--light" href="/contact">Talk to our team <span>↗</span></a>
      </section>
    </main>
  );
};

export default Product;
