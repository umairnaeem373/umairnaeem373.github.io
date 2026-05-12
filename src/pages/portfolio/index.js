import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Portfolio | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <span className="eyebrow">Selected Work</span>
            <h1 className="display-4 mb-0 mt-2">Portfolio</h1>
            <hr className="section-rule" />
          </Col>
        </Row>
        <div className="mb-5 po_items_ho">
          {dataportfolio.map((data, i) => (
            <article key={i} className="po_item">
              <a
                className="po_item__media"
                href={data.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${data.description} live project`}
              >
                <img
                  src={data.img}
                  alt={`${data.description} project preview`}
                  width="1440"
                  height="900"
                  loading="lazy"
                />
                <span className="po_item__overlay" aria-hidden="true">
                  View Live <span>↗</span>
                </span>
              </a>
              <div className="po_item__caption">
                <h2 className="po_item__title">{data.description}</h2>
                <a
                  className="po_item__link"
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </HelmetProvider>
  );
};
