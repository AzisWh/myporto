import React from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { ValidationError, useForm } from "@formspree/react";

function FormspreeFields({ formId }) {
  const [state, handleSubmit] = useForm(formId);

  if (state.succeeded) {
    return (
      <p className="contact-form-success" role="status">
        Thanks, your message has been sent.
      </p>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Name</label>
      <input className="form-control" id="contact-name" name="name" type="text" required />
      <ValidationError prefix="Name" field="name" errors={state.errors} className="contact-form-error" />

      <label htmlFor="contact-email">Email</label>
      <input className="form-control" id="contact-email" name="email" type="email" required />
      <ValidationError prefix="Email" field="email" errors={state.errors} className="contact-form-error" />

      <label htmlFor="contact-message">Message</label>
      <textarea className="form-control" id="contact-message" name="message" rows="6" required />
      <ValidationError prefix="Message" field="message" errors={state.errors} className="contact-form-error" />

      <ValidationError errors={state.errors} className="contact-form-error" />
      {state.errors && (
        <p className="contact-form-error" role="alert">
          Your message could not be sent. Please check the details and try again.
        </p>
      )}
      {state.submitting && <p role="status">Sending your message…</p>}

      <Button type="submit" disabled={state.submitting} className="mt-3">
        {state.submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function ContactForm() {
  const formId = (process.env.REACT_APP_FORMSPREE_FORM_ID || "").trim();

  return (
    <Container fluid className="contact-form-section" aria-labelledby="contact-form-heading">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={9} lg={7}>
            <h2 className="project-heading text-center" id="contact-form-heading">
              Send a <strong className="purple">Message</strong>
            </h2>
            {formId ? (
              <FormspreeFields formId={formId} />
            ) : (
              <p className="contact-form-setup" role="status">
                Contact form is not configured yet. Set REACT_APP_FORMSPREE_FORM_ID in your local .env file to enable it.
              </p>
            )}
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default ContactForm;
