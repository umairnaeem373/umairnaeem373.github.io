import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Home } from "../pages/home";
import { Portfolio } from "../pages/portfolio";
import { About } from "../pages/about";
import { ContactUs } from "../pages/contact";
import { Socialicons } from "../components/socialicons";

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="s_c">
      <div key={location.pathname} className="page-transition">
        <Routes location={location}>
          <Route exact path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Socialicons />
    </div>
  );
}

export default AppRoutes;
