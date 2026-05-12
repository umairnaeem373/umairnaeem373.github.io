import React, { useState } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, contactConfig } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormdata((prev) => ({ ...prev, loading: true, show: false }));

    const templateParams = {
      from_name: formData.email,
      user_name: formData.name,
      to_name: contactConfig.YOUR_EMAIL,
      message: formData.message,
    };

    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        templateParams,
        contactConfig.YOUR_USER_ID
      )
      .then(
        (result) => {
          console.log(result.text);
          setFormdata((prev) => ({
            ...prev,
            loading: false,
            message: "",
            alertmessage: "Thanks for reaching out — your message has been sent.",
            variant: "success",
            show: true,
          }));
        },
        (error) => {
          console.log(error.text);
          setFormdata((prev) => ({
            ...prev,
            loading: false,
            alertmessage: `Could not send your message: ${error.text}. Please try again or email ${contactConfig.YOUR_EMAIL} directly.`,
            variant: "danger",
            show: true,
          }));
          document.querySelector(".co_alert")?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      );
  };

  const handleChange = (e) => {
    setFormdata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | Contact</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <span className="eyebrow">Let’s Connect</span>
            <h1 className="display-4 mb-0 mt-2">Contact Me</h1>
            <hr className="section-rule" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            <div aria-live="polite">
              <Alert
                variant={formData.variant || "info"}
                className={`rounded-0 co_alert ${formData.show ? "d-block" : "d-none"}`}
                onClose={() => setFormdata((prev) => ({ ...prev, show: false }))}
                dismissible
              >
                <p className="my-0">{formData.alertmessage}</p>
              </Alert>
            </div>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="about__section-title">Get in Touch</h3>
            <address className="contact__details mt-4">
              <div className="contact__detail">
                <span className="contact__label">Email</span>
                <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                  {contactConfig.YOUR_EMAIL}
                </a>
              </div>
              {contactConfig.YOUR_FONE && (
                <div className="contact__detail">
                  <span className="contact__label">Phone</span>
                  <a href={`tel:${contactConfig.YOUR_FONE.replace(/\s+/g, "")}`}>
                    {contactConfig.YOUR_FONE}
                  </a>
                </div>
              )}
            </address>
            <p className="mt-4">{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row className="g-4">
                <Col md="6">
                  <label className="contact__label" htmlFor="name">Name</label>
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    value={formData.name || ""}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col md="6">
                  <label className="contact__label" htmlFor="email">Email</label>
                  <input
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    spellCheck={false}
                    type="email"
                    value={formData.email || ""}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <div className="mt-4">
                <label className="contact__label" htmlFor="message">Message</label>
                <textarea
                  className="form-control"
                  id="message"
                  name="message"
                  placeholder="Tell me about your project…"
                  rows="5"
                  value={formData.message || ""}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mt-4">
                <button
                  className="btn ac_btn ac_btn--primary"
                  type="submit"
                  disabled={formData.loading}
                  aria-busy={formData.loading}
                >
                  {formData.loading ? "Sending…" : "Send Message"}
                </button>
              </div>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={formData.loading ? "loading-bar" : "d-none"} aria-hidden="true"></div>
    </HelmetProvider>
  );
};
