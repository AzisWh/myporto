import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import mypdf from "../../Assets/MYCV_HIBATULAZIS.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <Container fluid className="resume-section home-resume-section" id="resume">
      <Container className="text-center">
        <h1 className="project-heading mb-5">
          <strong className="purple">My Resume</strong>
        </h1>
        {/* <p className="home-resume-summary">Download My Cv</p> */}
        <Button variant="primary" href={mypdf} download>
          <AiOutlineDownload />
          &nbsp;Download CV
        </Button>
      </Container>

      <Row className="resume">
        <Document
          file={mypdf}
          className="d-flex flex-column align-items-center"
          loading={<p className="text-light">Loading CV preview…</p>}
          error={<p className="text-light">CV preview could not be loaded.</p>}
        >
          <Page pageNumber={1} scale={width > 786 ? 0.9 : 0.45} />
        </Document>
      </Row>

      <Container className="text-center">
        <Button variant="primary" href={mypdf} download>
          <AiOutlineDownload />
          &nbsp;Download CV
        </Button>
      </Container>
    </Container>
  );
}

export default ResumeNew;
