import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <main className="main">
      {/* Hero Section */}
      <section id="hero" className="hero section">
        <img src="assets/img/hero-bg.jpg" alt="" data-aos="fade-in" />
        <div
          className="container text-center"
          data-aos="zoom-out"
          data-aos-delay={100}
        >
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2>Merwais Jalili</h2>
              <p>Building clean, efficient, and engaging interfaces as a Frontend Developer</p>
              <Link to="/about" className="btn-get-started">
                About Me
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* /Hero Section */}
    </main>
  );
};

export default Hero;
