import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Hero from "./components/Hero";
import About from "./components/pages/About";
import Resume from "./components/pages/Resume";
import Services from "./components/pages/Services";
import Contact from "./components/pages/Contact";
import Projects from "./components/pages/Projects";
import Loader from "./components/layouts/Loader";

const App = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    // نمایش Loader هر بار که مسیر تغییر می‌کنه
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
      AOS.refresh();
    }, 1000);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <>
      {loading && <Loader />}
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
