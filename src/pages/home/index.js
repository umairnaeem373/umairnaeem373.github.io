import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import profilePic from "../../assets/images/profile.jpg";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Home = () => {
  const animatedStrings = [
    introdata.animated.first,
    introdata.animated.second,
    introdata.animated.third,
  ];

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec d-block d-lg-flex align-items-center">
          <div
            className="h_bg-image order-1 order-lg-2 h-100"
            style={{ backgroundImage: `url(${profilePic})` }}
            role="img"
            aria-label="Portrait of Muhammad Umair"
          />
          <div className="text order-2 order-lg-1 h-100 d-lg-flex justify-content-center">
            <div className="align-self-center w-100">
              <div className="intro mx-auto">
                <span className="eyebrow mb-3">Full Stack Developer</span>
                <h2 className="intro__name">{introdata.title}</h2>
                <h1 className="intro__headline">
                  {prefersReducedMotion() ? (
                    introdata.animated.first
                  ) : (
                    <Typewriter
                      options={{
                        strings: animatedStrings,
                        autoStart: true,
                        loop: true,
                        deleteSpeed: 12,
                        delay: 60,
                      }}
                    />
                  )}
                </h1>
                <p className="intro__description">{introdata.description}</p>
                <div className="intro_btn-action">
                  <Link to="/portfolio" className="ac_btn ac_btn--primary">
                    My Portfolio <span aria-hidden="true">↗</span>
                  </Link>
                  <Link to="/contact" className="ac_btn ac_btn--outline">
                    Contact Me
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
