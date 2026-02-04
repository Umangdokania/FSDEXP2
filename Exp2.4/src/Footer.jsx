import React from "react";
import { Container } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-5">
      <Container className="text-center">
        <small>© {new Date().getFullYear()} VisionX • All Rights Reserved</small>
      </Container>
    </footer>
  );
}
