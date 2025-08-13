import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./TopNav.css"; // custom styles

export default function TopNav() {
  return (
    <Navbar expand="lg" className="custom-navbar sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          <span>💼</span> DealFlip
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav-links" />
        <Navbar.Collapse id="nav-links" className="justify-content-end">
          <Nav className="me-3">
            <Nav.Link as={Link} to="/onboard/seller" className="nav-item-link">
              Seller Signup
            </Nav.Link>
            <Nav.Link as={Link} to="/onboard/buyer" className="nav-item-link">
              Buyer Signup
            </Nav.Link>
          </Nav>
          <Button
            as={Link}
            to="/marketplace"
            variant="light"
            size="sm"
            className="marketplace-btn"
          >
            Marketplace
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
