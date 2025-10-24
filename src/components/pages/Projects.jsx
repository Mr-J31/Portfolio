import React from "react";

const Projects = () => {
  return (
    <>
      <section id="portfolio" className="portfolio section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>My Projects</h2>
          <p>Here are a few of my recent works available on GitHub.</p>
        </div>
        {/* End Section Title */}

        <div className="container">
          <div className="row gy-4" data-aos="fade-up" data-aos-delay={200}>
            {/* ==== Project 1 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/chefer.png"
                className="img-fluid"
                alt="Project 1"
              />
              <div className="portfolio-info">
                <h4>Chefer – Restaurant Website</h4>
                <p>Professional restaurant website with menu and online ordering.</p>
                <a
                  href="/assets/img/projectsImg/chefer.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/react-portfolio"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>

            {/* ==== Project 2 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/digitshop.png"
                className="img-fluid"
                alt="Project 2"
              />
              <div className="portfolio-info">
                <h4>Online Store – Mobile & Computer</h4>
                <p>E-commerce platform for buying mobiles and computers easily.</p>
                <a
                  href="/assets/img/projectsImg/digitshop.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/crypto-tracker"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>

            {/* ==== Project 3 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/movieApp.png"
                className="img-fluid"
                alt="Project 3"
              />
              <div className="portfolio-info">
                <h4>MovieApp – Movie Application</h4>
                <p>Mobile app to explore movies, reviews, and ratings.</p>
                <a
                  href="/assets/img/projectsImg/movieApp.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/weather-app"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>

            {/* ==== Project 4 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/weatherApp.png"
                className="img-fluid"
                alt="Project 3"
              />
              <div className="portfolio-info">
                <h4>Weather App – Forecast Tool</h4>
                <p>Weather forecasting app with a user-friendly interface.</p>
                <a
                  href="/assets/img/projectsImg/weatherApp.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/weather-app"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>

            {/* ==== Project 5 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/cafe.png"
                className="img-fluid"
                alt="Project 3"
              />
              <div className="portfolio-info">
                <h4>Cafe Website – Online Presence</h4>
                <p>Website for a cafe featuring menu and service details.</p>
                <a
                  href="/assets/img/projectsImg/cafe.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/weather-app"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>

            {/* ==== Project 6 ==== */}
            <div className="col-lg-4 col-md-6 portfolio-item">
              <img
                src="/assets/img/projectsImg/loginPage.png"
                className="img-fluid"
                alt="Project 3"
              />
              <div className="portfolio-info">
                <h4>Login Page – Secure Access</h4>
                <p>Modern and secure login page for apps and websites.</p>
                <a
                  href="/assets/img/projectsImg/loginPage.png"
                  title="Preview"
                  data-gallery="portfolio-gallery"
                  className="glightbox preview-link"
                >
                  <i className="bi bi-zoom-in" />
                </a>
                <a
                  href="https://github.com/USERNAME/weather-app"
                  title="View on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
