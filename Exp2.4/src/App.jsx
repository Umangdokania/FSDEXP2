import React from "react";
import { Routes, Route } from "react-router-dom";

import AppNavbar from "./AppNavbar";
import Footer from "./Footer";

import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import NotFound from "./NotFound";

export default function App() {
  return (
    <>
      <AppNavbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
