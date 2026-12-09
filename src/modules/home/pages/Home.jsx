import React from 'react';
import Hero from '../components/Hero';
import IndustrySolutions from '../components/IndustrySolutions';
import ProductsCarousel from '../components/ProductsCarousel';
import CustomerReviews from '../components/CustomerReviews';
import ContactBanner from '../components/ContactBanner';

// The Home page composes the approved landing page sections:
// 1. Hero with interactive 3D WebGL core
// 2. Full-Width Auto-Moving Industry Solutions Carousel
// 3. Auto-Moving Products Carousel with left stationary text
// 4. Customer Reviews Auto-Moving Carousel (Text-only)
// 5. Contact Us Wide Banner
const Home = () => {
  return (
    <main>
      <Hero />
      <IndustrySolutions />
      <ProductsCarousel />
      <CustomerReviews />
      <ContactBanner />
    </main>
  );
};

export default Home;
