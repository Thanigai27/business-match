import React from "react";
import { Card } from "react-bootstrap";
import "./Profile.css";

export default function Profile() {
  const storedProfile = localStorage.getItem("userProfile");
  const profile = storedProfile ? JSON.parse(storedProfile) : null;

  if (!profile) {
    return <p className="text-center mt-5">No profile found. Please complete onboarding.</p>;
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <Card style={{ width: "28rem" }} className="profile-card shadow-lg p-4">
        <Card.Body>
          <Card.Title className="mb-3">
            {profile.role === "seller" ? "Seller Profile" : "Buyer Profile"}
          </Card.Title>

          <p><strong>Full Name:</strong> {profile.fullName}</p>
          <p><strong>Company:</strong> {profile.company || "N/A"}</p>
          <p><strong>Email:</strong> {profile.email}</p>

          {profile.role === "buyer" ? (
            <>
              <p><strong>Budget Range:</strong> {profile.budgetMin} - {profile.budgetMax}</p>
              <p><strong>Preferred Industries:</strong> {profile.industries || "N/A"}</p>
            </>
          ) : (
            <>
              <p><strong>Selling:</strong> {profile.sellDesc || "N/A"}</p>
              <p><strong>Target Buyer:</strong> {profile.targetBuyer || "N/A"}</p>
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
