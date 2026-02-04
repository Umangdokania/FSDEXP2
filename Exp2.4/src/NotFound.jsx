import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="py-5 text-center">
      <h1 style={{ fontWeight: 900 }}>404</h1>
      <p className="text-muted">Page not found.</p>
      <Link to="/">Go back to Home</Link>
    </Container>
  );
}
