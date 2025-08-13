import React, { useState } from "react";
import buyersSeed from "../data/sampleBuyers";
import BuyerCard from "../components/BuyerCard";
import BuyerProfileModal from "../components/BuyerProfileModal";
import { useNavigate } from "react-router-dom";
import "./Marketplace.css"; // custom styles

export default function Marketplace() {
  const [buyers] = useState(buyersSeed);
  const [selected, setSelected] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();

  function onView(b) {
    setSelected(b);
    setShowProfile(true);
  }

  function onAccept(b) {
    setSelected(b);
    setShowProfile(true);
  }

  function onConfirmAccept(b) {
    const prev = JSON.parse(localStorage.getItem("matches") || "[]");
    prev.push({
      buyerId: b.id,
      buyer: b,
      matchedAt: new Date().toISOString(),
    });
    localStorage.setItem("matches", JSON.stringify(prev));
    setShowProfile(false);
    navigate("/match");
  }

  function onReject(b) {
    alert(`Buyer "${b.name}" rejected. We'll not show them again.`);
  }

  return (
    <div className="marketplace-container">
      <div className="header-section text-center">
        <h1 className="marketplace-title animate-fade-down">Buyer Marketplace</h1>
        <p className="text-muted animate-fade-up">
          Sellers review buyer cards and accept to create a match.
        </p>
      </div>

      <div className="card-grid">
        {buyers.map((b, index) => (
          <div className="animate-card" style={{ animationDelay: `${index * 0.1}s` }} key={b.id}>
            <BuyerCard
              buyer={b}
              onViewProfile={onView}
              onView={onView}
              onAccept={onAccept}
              onReject={onReject}
            />
          </div>
        ))}
      </div>

      <BuyerProfileModal
        show={showProfile}
        onHide={() => setShowProfile(false)}
        buyer={selected}
        onConfirmAccept={onConfirmAccept}
      />
    </div>
  );
}
