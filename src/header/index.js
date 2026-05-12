import React, { useEffect, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", menuOpen);
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("ovhidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link className="navbar-brand nav_ac" to="/" onClick={() => setMenuOpen(false)}>
            {logotext}
          </Link>
          <div className="d-flex align-items-center gap-2">
            <Themetoggle />
            <button
              type="button"
              className="menu__button nav_ac"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
            >
              {menuOpen ? <VscClose aria-hidden="true" /> : <VscGrabber aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="site-navigation"
          className={`site__navigation ${menuOpen ? "menu__opend" : ""}`}
          aria-hidden={!menuOpen}
        >
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <nav aria-label="Main navigation">
                  <ul className="the_menu">
                    <li className="menu_item">
                      <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
                    </li>
                    <li className="menu_item">
                      <Link onClick={() => setMenuOpen(false)} to="/portfolio">Portfolio</Link>
                    </li>
                    <li className="menu_item">
                      <Link onClick={() => setMenuOpen(false)} to="/about">About</Link>
                    </li>
                    <li className="menu_item">
                      <Link onClick={() => setMenuOpen(false)} to="/contact">Contact</Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div>
              <a href={socialprofils.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href={socialprofils.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            <p className="copyright m-0">© {new Date().getFullYear()} {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top" aria-hidden="true"></div>
      <div className="br-bottom" aria-hidden="true"></div>
      <div className="br-left" aria-hidden="true"></div>
      <div className="br-right" aria-hidden="true"></div>
    </>
  );
};

export default Headermain;
