import React from "react";
import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function AppNavbar() {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "700" : "400",
    color: isActive ? "#ffc107" : "rgba(255,255,255,.75)",
    textDecoration: "none",
    padding: "8px 12px",
  });

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" style={{ fontWeight: 800 }}>
          VisionX
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <NavLink to="/" style={linkStyle}>
              Home
            </NavLink>
            <NavLink to="/about" style={linkStyle}>
              About
            </NavLink>
            <NavLink to="/services" style={linkStyle}>
              Services
            </NavLink>
            <NavLink to="/contact" style={linkStyle}>
              Contact
            </NavLink>
          </Nav>

          <div className="d-flex gap-2 mt-3 mt-lg-0">
            <Button variant="outline-light">Login</Button>
            <Button variant="warning">Sign Up</Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
