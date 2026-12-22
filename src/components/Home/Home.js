import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import profile from "../../Assets/profile-photo.jpg";
import Particle from "../Particle";
import Techstack from "../About/Techstack";
import Toolstack from "../About/Toolstack";
import Home2 from "./Home2";
import Type from "./Type";
import Resume from "../Resume/ResumeNew";
import ContactForm from "./ContactForm";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name">
                  {" "}
                  Hibatul Azis Anshari Wihasto
                </strong>
              </h1>

              <p className="home-intro-copy">
                Frontend Engineer focused on building engaging web and mobile
                applications. With 3 years of professional experience, I turn
                product requirements and designs into responsive, intuitive
                interfaces, and connect them to the services behind the scenes.
                I enjoy collaborating with teams to solve practical problems and
                make digital products easier to use.
              </p>
              <div className="home-typewriter">
                <Type />
              </div>
            </Col>
            <Col md={5} className="home-profile-column text-center">
              <img
                src={profile}
                alt="Hibatul Azis Anshari Wihasto"
                width={1086}
                height={1448}
                fetchpriority="high"
                className="img-fluid home-profile-image"
              />
            </Col>
          </Row>
        </Container>
      </Container>

      <Container
        fluid
        className="about-section home-tech-section"
        id="tech-stack"
      >
        <Container>
          <h1 className="project-heading text-center">
            Tech <strong className="purple">I Use</strong>
          </h1>
          <Techstack />
          <h2 className="project-heading text-center">
            <strong className="purple">Tools</strong> I Use
          </h2>
          <Toolstack />
        </Container>
      </Container>

      <Resume />

      <Home2 />
      <ContactForm />
    </section>
  );
}

export default Home;
