import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const features = [
  { id: 1, title: "Fast UI", text: "Responsive components with React-Bootstrap." },
  { id: 2, title: "Routing", text: "Multiple pages using React Router." },
  { id: 3, title: "Clean Layout", text: "Navbar + pages + footer structured properly." },
];

export default function Home() {
  return (
    <Container className="py-5">
      <Row className="align-items-center g-4">
        <Col lg={6}>
          <h1 style={{ fontWeight: 800 }}>Responsive Navbar Application</h1>
          <p className="text-muted">
            This is a well-organized React app using a UI component library
            (React-Bootstrap) with routing and responsiveness.
          </p>
          <Button variant="warning">Get Started</Button>
        </Col>

        <Col lg={6}>
          <Row className="g-3">
            {features.map((f) => (
              <Col md={12} key={f.id}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <Card.Title>{f.title}</Card.Title>
                    <Card.Text className="text-muted">{f.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
