import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import "./BuyerCard.css"; // custom styles

export default function BuyerCard({ buyer, onViewProfile, onAccept, onReject }) {
  return (
    <Card className="mb-4 buyer-card shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="fw-bold buyer-title">
              {buyer.company}
              <small className="text-muted"> — {buyer.name}</small>
            </h5>
            <div className="text-light small">
              {buyer.industry} • {buyer.location}
            </div>
            <div className="mt-2">
              <Badge
                bg={buyer.verified ? "success" : "secondary"}
                className="me-2 p-2"
              >
                {buyer.verified ? "✅ Verified" : "❌ Unverified"}
              </Badge>
              <Badge bg="info" className="me-2 p-2">
                💰 ₹{buyer.budgetMin.toLocaleString()}–{buyer.budgetMax.toLocaleString()}
              </Badge>
              <Badge bg="light" text="dark" className="p-2">
                ⏳ {buyer.timeToClose}
              </Badge>
            </div>
          </div>

          <div className="d-flex flex-column align-items-end">
            <div className="mb-2 text-light small">
              Experience: {buyer.acquisitionExperience}
            </div>
            <div className="button-group">
              <Button
                size="sm"
                variant="outline-light"
                className="me-2 glow-btn"
                onClick={() => onViewProfile(buyer)}
              >
                👁 View
              </Button>
              <Button
                size="sm"
                variant="success"
                className="me-1 glow-btn"
                onClick={() => onAccept(buyer)}
              >
                ✅ Accept
              </Button>
              <Button
                size="sm"
                variant="danger"
                className="glow-btn"
                onClick={() => onReject(buyer)}
              >
                ❌ Reject
              </Button>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
