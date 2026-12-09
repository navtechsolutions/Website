
import React from "react";
import { Link } from "react-router-dom";
import "./ProductsCarousel.css";

const productCards = [
  {
    name: "TS101 Basic 4G",
    image: "/images/products/TS101Basic 4G.png",
    slug: "ts101basic-4g",
    badge: "AIS 140",
  },
  {
    name: "BHARAT101 Plus 4G",
    image: "/images/products/BHARAT101 PLUS 4G.png",
    slug: "bharat101-plus-4g",
    badge: "AIS 140",
  },
  {
    name: "BHARAT101 with IRNSS",
    image: "/images/products/BHARAT101- WITH IRNSS.png",
    slug: "bharat101-with-irnss",
    badge: "NavIC",
  },
  {
    name: "AT101 4G",
    image: "/images/products/AT101.png",
    slug: "at101-4g",
    badge: "Premium",
  },
  {
    name: "TS101 Basic EV",
    image: "/images/products/TS101 BASIC EV.png",
    slug: "ts101-basic-ev",
    badge: "EV Ready",
  },
  {
    name: "UX101 Advanced",
    image: "/images/products/UX101 - AL++.png",
    slug: "ux101-al-plus-plus",
    badge: "Pro",
  },
  {
    name: "Fuel Sensor",
    image: "/images/products/Fuelsensor.png",
    slug: "fuel-sensor",
    badge: "IoT",
  },
  {
    name: "Panic Button",
    image: "/images/products/Panicbutton.png",
    slug: "panic-button",
    badge: "Safety",
  },
];

// Duplicate items to create a continuous scrolling effect
const carouselItems = [...productCards, ...productCards];

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="prod-card"
      key={`${product.slug}`}
    >
      <div className="prod-card-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="prod-card-info">
        <h3>{product.name}</h3>
        <span className="prod-card-badge">{product.badge}</span>
      </div>

      <span className="prod-card-arrow">↗</span>
    </Link>
  );
};

const ProductCarouselColumn = ({ direction }) => {
  return (
    <div className="prod-carousel-right">
      <div className="prod-carousel-viewport">
        <div
          className={`prod-carousel-track ${
            direction === "down" ? "prod-scroll-down" : "prod-scroll-up"
          }`}
        >
          {carouselItems.map((product, index) => (
            <ProductCard
              product={product}
              key={`${direction}-${product.slug}-${index}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductsCarousel = () => {
  return (
    <section className="products-carousel-section">
      <div className="prod-layout">

        {/* LEFT CONTENT */}
        <div className="prod-content">
          <span className="prod-eyebrow">OUR PRODUCTS</span>

          <h2>
            Smart Technology.
            <br />
            <span>Smarter Mobility.</span>
          </h2>

          <p>
            Explore our range of intelligent GPS tracking devices and
            IoT solutions designed to make vehicle tracking, fleet
            management and operational monitoring simpler and smarter.
          </p>

          <Link to="/products" className="prod-explore-btn">
            Explore All Products
            <span>→</span>
          </Link>
        </div>

        {/* TWO SIDE-BY-SIDE CAROUSELS */}
        <div className="prod-carousels-wrapper">
          <ProductCarouselColumn direction="up" />
          <ProductCarouselColumn direction="down" />
        </div>

      </div>
    </section>
  );
};

export default ProductsCarousel;
