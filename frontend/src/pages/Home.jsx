import React from "react";
import HeroSection from "../components/Hero";
import FeaturedPizza from "../components/FeaturedPizza";
import AboutUs from "../components/AboutUs";
import Testimonial from "../components/Testimonial";
import CTABanner from "../components/Call-to-Action";
import Gallery from "../components/Gallery";

function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <FeaturedPizza />
      <AboutUs />
      <Testimonial />
      <CTABanner />
      <Gallery />
    </div>
  );
}

export default Home;
