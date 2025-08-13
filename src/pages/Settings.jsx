import React from "react";
import { Card, Button } from "react-bootstrap";
import "./Settings.css"; // custom styles

export default function Settings() {
  return (
    <div className="settings-page">
      <Card className="p-4 settings-card animate__animated animate__fadeInUp">
        <h3 className="mb-3 text-gradient">⚙️ Settings</h3>
        <p className="text-muted">
          Manage your <strong>notifications</strong>, <strong>privacy</strong>, and <strong>billing</strong> preferences here.
        </p>
        <Button 
          variant="primary" 
          className="mt-3 custom-btn" 
          onClick={() => alert('Open notification settings (stub)')}
        >
          Edit Settings
        </Button>
      </Card>
    </div>
  );
}
