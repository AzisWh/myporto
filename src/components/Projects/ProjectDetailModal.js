import React from "react";
import { Modal } from "react-bootstrap";
import { AiFillGithub, AiOutlineCheckCircle, AiOutlineClose } from "react-icons/ai";
import { FiExternalLink } from "react-icons/fi";
import { getValidDemoLinks, getValidGithubLink } from "./projectLinks";

const CATEGORY_LABELS = {
  professional: "Professional",
  freelance: "Freelance",
  personal: "Personal & Learning",
  uiux: "UI/UX Design",
};

function ProjectDetailModal({ show, onHide, project }) {
  if (!project) {
    return null;
  }

  const categoryLabel = CATEGORY_LABELS[project.category] || "Personal & Learning";
  const projectCode = project.projectNumber
    ? `PROJECT ${String(project.projectNumber).padStart(2, "0")}`
    : "PROJECT";
  const ghLink = getValidGithubLink(project);
  const demoLinks = getValidDemoLinks(project);
  const hasFeatures = Array.isArray(project.keyFeatures) && project.keyFeatures.length > 0;
  const hasTags = Array.isArray(project.tags) && project.tags.length > 0;

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="lg"
      scrollable
      dialogClassName="project-detail-modal-dialog"
      contentClassName="project-detail-modal-content"
      aria-labelledby="project-detail-modal-title"
    >
      <div className="project-detail-header">
        <div className="project-detail-header-text">
          <div className="project-detail-meta">
            <span className="project-detail-code">{projectCode}</span>
            <span className="project-detail-category">{categoryLabel}</span>
          </div>
          <h2 id="project-detail-modal-title" className="project-detail-title">
            {project.title}
          </h2>
          {project.subtitle && (
            <p className="project-detail-subtitle">{project.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          className="project-detail-close"
          onClick={onHide}
          aria-label="Close project details"
        >
          <AiOutlineClose aria-hidden="true" />
        </button>
      </div>

      <Modal.Body className="project-detail-body">
        <div className="project-detail-info-grid">
          <div className="project-detail-info-block">
            <span className="project-detail-section-label">DEVELOPER ROLE</span>
            <p className="project-detail-role">{project.role || "Developer"}</p>
          </div>
          {hasTags && (
            <div className="project-detail-info-block">
              <span className="project-detail-section-label">TECH STACK</span>
              <div className="project-detail-tech-list">
                {project.tags.map((tag, index) => (
                  <span key={`${tag.name}-${index}`} className="project-detail-tech-chip">
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="project-detail-section">
          <span className="project-detail-section-label">OVERVIEW</span>
          <p className="project-detail-overview">{project.description}</p>
        </div>

        {hasFeatures && (
          <div className="project-detail-section project-detail-section-last">
            <span className="project-detail-section-label">KEY FEATURES</span>
            <ul className="project-detail-features-grid">
              {project.keyFeatures.map((feature, index) => (
                <li key={index} className="project-detail-feature-item">
                  <AiOutlineCheckCircle
                    className="project-detail-feature-icon"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal.Body>

      {(ghLink || demoLinks.length > 0) && (
        <div className="project-detail-actions">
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
      )}
    </Modal>
  );
}

export default ProjectDetailModal;
