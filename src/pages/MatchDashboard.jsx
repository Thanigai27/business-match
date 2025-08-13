import React, { useEffect, useState } from "react";
import { Card, Button, ListGroup, Badge, ProgressBar } from "react-bootstrap";
import { mockSummarize } from "../utils/mockAI";
import "./MatchDashboard.css";

const steps = [
  "Intro & NDA",
  "LOI / terms",
  "Financial DD",
  "Operational DD",
  "Purchase Agreement",
  "Close"
];

export default function MatchDashboard() {
  const [matches, setMatches] = useState([]);
  const [active, setActive] = useState(0);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("matches") || "[]");
    setMatches(s);
  }, []);

  async function handleAutoSummarize() {
    setLoading(true);
    try {
      const mockText = matches[0]?.buyer?.notes || "No documents uploaded";
      const res = await mockSummarize(mockText);
      setSummary(res);
    } finally {
      setLoading(false);
    }
  }

  if (!matches.length) {
    return (
      <div className="dashboard-container">
        <Card className="p-4 animate-fade-in">
          No matches yet. Accept a buyer to start a guided flow.
        </Card>
      </div>
    );
  }

  const progressPercent = ((active + 1) / steps.length) * 100;

  return (
    <div className="dashboard-container">
      <div className="header-section animate-slide-down">
        <h2 className="dashboard-title">
          Match: {matches[0].buyer.company} — {matches[0].buyer.name}
        </h2>
        <div className="text-muted">
          Matched at:{" "}
          {new Date(matches[0].matchedAt).toLocaleString()}
        </div>
      </div>

      <Card className="p-3 mb-4 animate-fade-up">
        <h6>Acquisition Pipeline</h6>
        <ProgressBar
          now={progressPercent}
          label={`${Math.round(progressPercent)}%`}
          className="mb-3"
          animated
        />
        <ListGroup variant="flush">
          {steps.map((s, i) => (
            <ListGroup.Item
              key={s}
              className={`d-flex justify-content-between align-items-center step-item ${
                i === active ? "active-step" : ""
              }`}
            >
              <div>
                <strong>{s}</strong>
                <div className="small text-muted">
                  What to complete for this step
                </div>
              </div>
              <div>
                <Badge
                  bg={i <= active ? "success" : "secondary"}
                  className="me-2"
                >
                  {i <= active ? "Done/Active" : "Pending"}
                </Badge>
                <Button
                  size="sm"
                  variant={i === active ? "primary" : "outline-secondary"}
                  onClick={() => setActive(i)}
                >
                  Mark active
                </Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card>

      <Card className="p-3 mb-4 animate-fade-up">
        <h6>AI & Documents</h6>
        <p className="text-muted">
          Use the document summarizer to extract risks & highlights for quick review.
        </p>
        <div className="d-flex gap-2 flex-wrap">
          <Button
            onClick={handleAutoSummarize}
            disabled={loading}
            variant="info"
          >
            {loading ? "Analyzing..." : "Auto summarize buyer docs (mock)"}
          </Button>
          <Button
            variant="outline-primary"
            onClick={() => alert("Open template: NDA/LOI templates (stub)")}
          >
            Open templates
          </Button>
        </div>

        {summary && (
          <div className="mt-3 animate-fade-in">
            <h6>Auto Summary</h6>
            <div className="p-3 bg-white border rounded shadow-sm">
              <p>{summary.summary}</p>
              <ul>
                {summary.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Card>

      <Card className="p-3 animate-fade-up">
        <h6>Next Actions</h6>
        <div className="d-flex gap-2 flex-wrap">
          <Button
            variant="primary"
            onClick={() => alert("Message buyer (stub)")}
          >
            Message
          </Button>
          <Button
            variant="success"
            onClick={() => alert("Start DD checklist (stub)")}
          >
            Start DD
          </Button>
        </div>
      </Card>
    </div>
  );
}
