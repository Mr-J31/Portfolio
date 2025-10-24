import React, { useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Skills = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // فعال‌سازی AOS
    AOS.init({
      duration: 800,
      once: true,
    });

    const container = containerRef.current;
    if (!container) return;

    const progressBars = container.querySelectorAll(".progress-bar");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            progressBars.forEach((bar) => {
              const value = bar.getAttribute("aria-valuenow");
              bar.style.width = value + "%";
              bar.style.transition = "width 1.5s ease-in-out";
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills section" ref={containerRef}>
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>
      </div>
      {/* End Section Title */}

      <div className="container" data-aos="fade-up" data-aos-delay={100}>
        <div className="row skills-content skills-animation">
          <div className="col-lg-6">
            {/* Skill 1 */}
            <div className="progress">
              <span className="skill">
                <span>HTML</span> <i className="val">100%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="100"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>

            {/* Skill 2 */}
            <div className="progress">
              <span className="skill">
                <span>CSS</span> <i className="val">90%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="90"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>

            {/* Skill 3 */}
            <div className="progress">
              <span className="skill">
                <span>JavaScript</span> <i className="val">75%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="75"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            {/* Skill 4 */}
            <div className="progress">
              <span className="skill">
                <span>React</span> <i className="val">80%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="80"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>

            {/* Skill 5 */}
            <div className="progress">
              <span className="skill">
                <span>Tailwind CSS</span> <i className="val">80%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="80"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>

            {/* Skill 6 */}
            <div className="progress">
              <span className="skill">
                <span>Bootstrap</span> <i className="val">95%</i>
              </span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="95"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "0%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
