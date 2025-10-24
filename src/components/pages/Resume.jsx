import React from "react";

const Resume = () => {
  return (
    <section id="resume" className="resume section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Resume</h2>
        <p>My journey and experience in frontend development</p>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay={100}>
            <h3 className="resume-title">Summary</h3>
            <div className="resume-item pb-0">
              <h4>Merwais Jalili</h4>
              <p>
                <em>
                  Enthusiastic Frontend Developer eager to learn and contribute
                  to web projects. Skilled in HTML, CSS, and JavaScript, with
                  a passion for creating clean and user-friendly interfaces.
                </em>
              </p>
              <ul>
                <li>Herat, Afghanistan</li>
                <li>+93 701 558 701</li>
                <li>merwaisjalili62@gmail.com</li>
              </ul>
            </div>

            <h3 className="resume-title">Education</h3>
            <div className="resume-item">
              <h4>Bachelor's in Computer Science</h4>
              <h5>2020 - 2024</h5>
              <p>
                <em>Hariwa University, Herat, Afghanistan</em>
              </p>
              <p>
                Studied web development fundamentals, programming languages,
                and software engineering principles.
              </p>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay={200}>
            <h3 className="resume-title">Professional Experience</h3>
            <div className="resume-item">
              <h4>Frontend Developer Intern</h4>
              <h5>2023 - Present</h5>
              <p>
                <em>Freelance / Personal Projects</em>
              </p>
              <ul>
                <li>Built small websites and UI components using React.js.</li>
                <li>Practiced responsive design with HTML, CSS, and Bootstrap.</li>
                <li>Implemented simple animations and interactive features.</li>
                <li>Learned version control using Git and GitHub.</li>
              </ul>
            </div>

            <div className="resume-item">
              <h4>Junior Web Developer</h4>
              <h5>2022 - 2023</h5>
              <p>
                <em>Freelance Projects</em>
              </p>
              <ul>
                <li>Developed portfolio websites for local clients.</li>
                <li>Converted designs (Figma) into functional web pages.</li>
                <li>Practiced debugging, testing, and improving site performance.</li>
                <li>Collaborated with clients to meet basic website needs.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
