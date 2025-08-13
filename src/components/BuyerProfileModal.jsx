import React, { useState } from "react";
import { Modal, Button, ListGroup, Form } from "react-bootstrap";
import { mockSummarize } from "../utils/mockAI";
import "./BuyerProfileModal.css";

export default function BuyerProfileModal({ show, onHide, buyer, onConfirmAccept }) {
  const [loading, setLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState(null);
  const [fileText, setFileText] = useState("");

  if (!buyer) return null;

  async function handleFakeAnalyze() {
    setLoading(true);
    try {
      const docText = fileText || buyer.notes || "No doc content";
      const res = await mockSummarize(docText);
      setAiSummary(res);
    } finally {
      setLoading(false);
    }
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setFileText(String(reader.result));
    reader.readAsText(file);
  }

  return (
    <Modal show={show} onHide={onHide} size="lg" centered dialogClassName="buyer-modal">
      <Modal.Header closeButton className="buyer-modal-header">
        <Modal.Title className="text-white">
          {buyer.company} — {buyer.name}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="buyer-modal-body">
        <div className="mb-3 fade-in">
          <strong>Industry:</strong> {buyer.industry} • <strong>Location:</strong> {buyer.location}
        </div>

        <ListGroup className="mb-3 custom-list">
          <ListGroup.Item>💰 <strong>Budget:</strong> ₹{buyer.budgetMin.toLocaleString()} — ₹{buyer.budgetMax.toLocaleString()}</ListGroup.Item>
          <ListGroup.Item>⏳ <strong>Time to close:</strong> {buyer.timeToClose}</ListGroup.Item>
          <ListGroup.Item>🏆 <strong>Experience:</strong> {buyer.acquisitionExperience}</ListGroup.Item>
          <ListGroup.Item>📊 <strong>Revenue (rep):</strong> ₹{buyer.revenue?.toLocaleString() || "—"}</ListGroup.Item>
          <ListGroup.Item>📈 <strong>EBITDA (rep):</strong> ₹{buyer.ebitda?.toLocaleString() || "—"}</ListGroup.Item>
        </ListGroup>

        <div className="mb-3 fade-in">
          <strong>Notes:</strong>
          <div className="p-3 bg-dark text-light rounded shadow-sm">{buyer.notes}</div>
        </div>

        <Form.Group className="mb-3 fade-in">
          <Form.Label className="fw-bold text-white">📄 Upload document to analyze (optional)</Form.Label>
          <Form.Control
            type="file"
            accept=".txt,.md"
            onChange={handleFileChange}
            className="custom-file-input"
          />
        </Form.Group>

        <div className="d-flex gap-2 fade-in">
          <Button variant="outline-light" className="glow-btn" onClick={handleFakeAnalyze} disabled={loading}>
            {loading ? "Analyzing..." : "🤖 Analyze docs & summarize"}
          </Button>
          <Button variant="success" className="glow-btn" onClick={() => onConfirmAccept(buyer)}>
            ✅ Confirm Accept / Match
          </Button>
        </div>

        {aiSummary && (
          <div className="mt-4 ai-summary animate-summary">
            <h6>AI Summary</h6>
            <div className="p-3 bg-light border rounded">
              <strong>Summary:</strong>
              <p>{aiSummary.summary}</p>
              <strong>Highlights:</strong>
              <ul>
                {aiSummary.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
