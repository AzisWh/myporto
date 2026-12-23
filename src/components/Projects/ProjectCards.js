import React from "react";
import Card from "react-bootstrap/Card";
import { Row, Col } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FiExternalLink, FiZoomIn } from "react-icons/fi";
import { getValidDemoLinks, getValidGithubLink } from "./projectLinks";

function ProjectCards(props) {
  const ghLink = getValidGithubLink(props);
  const demoLinks = getValidDemoLinks(props);

  return (
    <Card className="project-card-view" style={{ backgroundColor: "#1e1e2f", color: "#ffffff" }}>
      <Card.Body className="d-flex flex-column justify-content-center">
        <Row className="align-items-center g-3">
          <Col md={4} className="project-card-image">
            <button
              type="button"
              className="project-image-trigger"
              onClick={props.onPreviewImage}
              aria-label={`Preview ${props.title} image`}
            >
              <Card.Img
                variant="top"
                src={props.imgPath}
                alt={`${props.title} preview`}
                width={props.imgWidth}
                height={props.imgHeight}
                loading="lazy"
                className="img-fluid"
              />
              <span className="project-image-zoom-hint" aria-hidden="true">
                <FiZoomIn />
              </span>
            </button>
          </Col>
          <Col md={8} className="project-card-content text-start">
            <Card.Title className="project-card-title">{props.title}</Card.Title>
            <Card.Text className="project-card-summary">
              {props.shortDescription || props.description}
            </Card.Text>
            <div className="project-links">
              <button
                type="button"
                className="btn btn-primary project-action-btn"
                onClick={props.onViewDetail}
              >
                View Detail
              </button>
              {ghLink && (
                <a
                  href={ghLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn project-action-btn project-action-btn-secondary"
                >
                  <AiFillGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {demoLinks.map((demo, index) => (
                <a
                  key={`${demo.label}-${index}`}
                  href={demo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn project-action-btn project-action-btn-demo"
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>{demo.label}</span>
                </a>
              ))}
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
