import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Testimonials</h2>
        <p>Feedback from people I’ve worked with as a frontend developer</p>
      </div>
      {/* End Section Title */}

      <div className="container" data-aos="fade-up" data-aos-delay={100}>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="testimonial-item">
              <img
                src="assets/img/testimonials/testimonials.jpg"
                className="testimonial-img"
                alt="Saul Goodman"
              />
              <h3>Saul Goodman</h3>
              <h4>CEO & Founder</h4>
              <div className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </div>
              <p>
                <i className="bi bi-quote quote-icon-left" />
                <span>
                  Working with Merwais was smooth and efficient. His enthusiasm for learning new things really stands out!
                </span>
                <i className="bi bi-quote quote-icon-right" />
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item">
              <img
                src="assets/img/testimonials/testimonials.jpg"
                className="testimonial-img"
                alt="Sara Wilsson"
              />
              <h3>Sara Wilsson</h3>
              <h4>Designer</h4>
              <div className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </div>
              <p>
                <i className="bi bi-quote quote-icon-left" />
                <span>
                  Merwais is very dedicated. Even as a beginner, he’s eager to improve and contribute to projects.
                </span>
                <i className="bi bi-quote quote-icon-right" />
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item">
              <img
                src="assets/img/testimonials/testimonials.jpg"
                className="testimonial-img"
                alt="Jena Karlis"
              />
              <h3>Jena Karlis</h3>
              <h4>Store Owner</h4>
              <div className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </div>
              <p>
                <i className="bi bi-quote quote-icon-left" />
                <span>
                  I was impressed by his commitment. He learns quickly and applies new skills effectively.
                </span>
                <i className="bi bi-quote quote-icon-right" />
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item">
              <img
                src="assets/img/testimonials/testimonials.jpg"
                className="testimonial-img"
                alt="Matt Brandon"
              />
              <h3>Matt Brandon</h3>
              <h4>Freelancer</h4>
              <div className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </div>
              <p>
                <i className="bi bi-quote quote-icon-left" />
                <span>
                  Great communication and curiosity. Merwais is constantly exploring new ways to solve problems.
                </span>
                <i className="bi bi-quote quote-icon-right" />
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item">
              <img
                src="assets/img/testimonials/testimonials.jpg"
                className="testimonial-img"
                alt="John Larson"
              />
              <h3>John Larson</h3>
              <h4>Entrepreneur</h4>
              <div className="stars">
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
                <i className="bi bi-star-fill" />
              </div>
              <p>
                <i className="bi bi-quote quote-icon-left" />
                <span>
                  A beginner with a lot of potential! His fresh perspective brings energy to the team.
                </span>
                <i className="bi bi-quote quote-icon-right" />
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
