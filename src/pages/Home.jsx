import React from "react";
import { Button, Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Home.css"; // custom styles

export default function Home() {
  return (
    <div className="home-page">
      <div className="overlay"></div>

      
      <Card className="custom-card text-center animate-fade-in">
        <h3 className="mb-3">
          🚀 Welcome to <span className="brand">DealFlip</span>
        </h3>
        <p className="tagline">
          Connecting sellers and buyers with a fresh, modern approach.
        </p>
        <div className="mt-4">
          <Button as={Link} to="/onboard/seller" className="me-3 btn-glow">
            Sign up as Seller
          </Button>
          <Button
            as={Link}
            to="/onboard/buyer"
            variant="outline-light"
            className="btn-outline-glow"
          >
            Sign up as Buyer
          </Button>
        </div>
      </Card>

   
      <Card className="custom-card-secondary text-center animate-slide-up mt-5">
        <h5 className="mb-3 text-highlight">💡 How It Works</h5>
        <Row>
          <Col md={4}>
            <h6>📤 Sellers Start</h6>
            <p>List your opportunity and reach out to buyers directly.</p>
          </Col>
          <Col md={4}>
            <h6>🤝 Matching Process</h6>
            <p>AI-powered matchmaking for smooth and relevant deals.</p>
          </Col>
          <Col md={4}>
            <h6>✅ Guided to Close</h6>
            <p>Templates, checklists, and workflows to finalize faster.</p>
          </Col>
        </Row>
      </Card>

    
      <div className="cta-banner text-center mt-5 animate-fade-in">
        <h4>Ready to flip your next big deal?</h4>
        <Button as={Link} to="/marketplace" className="btn-cta mt-3">
          Explore Marketplace
        </Button>
      </div>
    </div>
  );
}
