import React from "react";
import { Modal } from "react-bootstrap";
import { AiOutlineClose } from "react-icons/ai";

function ProjectImageModal({ show, onHide, project }) {
  if (!project) {
    return null;
  }

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      dialogClassName="project-image-modal-dialog"
      contentClassName="project-image-modal-content"
      aria-labelledby="project-image-modal-title"
    >
      <div className="project-image-modal-header">
        <div className="project-image-modal-heading">
          <h2 id="project-image-modal-title" className="project-image-modal-title">
            {project.title}
          </h2>
          {project.subtitle && (
            <p className="project-image-modal-subtitle">{project.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          className="project-detail-close"
          onClick={onHide}
          aria-label="Close image preview"
        >
          <AiOutlineClose aria-hidden="true" />
        </button>
      </div>

      <Modal.Body className="project-image-modal-body">
        <div className="project-image-stage">
          <img
            src={project.imgPath}
            alt={`${project.title} full preview`}
            width={project.imgWidth}
            height={project.imgHeight}
            className="project-image-full"
          />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default ProjectImageModal;
