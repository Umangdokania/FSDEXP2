import React from "react";
import { Container, Card } from "react-bootstrap";

export default function About() {
  return (
    <Container className="py-5">
      <Card className="shadow-sm">
        <Card.Body>
          <h2 style={{ fontWeight: 800 }}>About</h2>
          <p className="text-muted mb-0">
            This page explains the application. The navbar stays on top, and links
            navigate without reloading thanks to React Router.
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
