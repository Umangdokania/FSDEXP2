import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const services = [
  { id: 1, title: "UI Components", desc: "Use pre-built Navbar, Cards, Buttons." },
  { id: 2, title: "Responsive Layout", desc: "Works on mobile, tablet, desktop." },
  { id: 3, title: "Page Navigation", desc: "Multi-page app with clean routes." },
];

export default function Services() {
  return (
    <Container className="py-5">
      <h2 style={{ fontWeight: 800 }} className="mb-4">
        Services
      </h2>

      <Row className="g-4">
        {services.map((s) => (
          <Col md={6} lg={4} key={s.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{s.title}</Card.Title>
                <Card.Text className="text-muted">{s.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
