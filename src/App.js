import React from 'react';
import { Container, Navbar, Nav, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* React-Bootstrap Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">MyReactApp</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading and Content Container */}
        <Container>
          {/* Heading */}
          <header className="text-center my-5">
            <h1 className="display-4 fw-bold text-primary">Welcome to My React Site</h1>
            <p className="lead text-muted">
              Built beautifully with React-Bootstrap components.
            </p>
          </header>

          {/* Cards Section (Grid layout with 3 Cards) */}
          <Row className="g-4 mb-5">
            {/* Card 1 */}
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="https://picsum.photos/id/101/300/200" alt="Card 1 image" />
                <Card.Body>
                  <Card.Title>Feature One</Card.Title>
                  <Card.Text>
                    Discover amazing UI flexibility with React-Bootstrap. Everything is pre-styled and highly responsive out of the box.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="https://picsum.photos/id/102/300/200" alt="Card 2 image" />
                <Card.Body>
                  <Card.Title>Feature Two</Card.Title>
                  <Card.Text>
                    React Fragments keep your rendered HTML clean by preventing unnecessary wrapping divs in the DOM structure.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="https://picsum.photos/id/103/300/200" alt="Card 3 image" />
                <Card.Body>
                  <Card.Title>Feature Three</Card.Title>
                  <Card.Text>
                    Using standard Bootstrap grid classes like Row and Col makes your page seamlessly adapt to mobile, tablet, and desktop screens.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;