import React, { useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { CSSTransition, TransitionGroup } from "react-transition-group";

import TopNav from "./components/TopNav";
import Home from "./pages/Home";
import Onboarding from "./pages/Onboarding";
import Marketplace from "./pages/Marketplace";
import MatchDashboard from "./pages/MatchDashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import "./App.css";

export default function App() {
  const location = useLocation();
  const nodeRef = useRef(null);  // create a ref for CSSTransition

  return (
    <>
      <TopNav />
      <div className="animated-bg">
        <Container fluid className="mt-4">
          <Row>
            <Col md={2} className="d-none d-md-block">
              <nav className="sidebar glass">
                <ul className="list-unstyled">
                  <li><Link to="/">🏠 Home</Link></li>
                  <li><Link to="/marketplace">🛒 Marketplace</Link></li>
                  <li><Link to="/match">💬 Matches</Link></li>
                  <li><Link to="/profile">👤 Profile</Link></li>
                  <li><Link to="/settings">⚙️ Settings</Link></li>
                </ul>
              </nav>
            </Col>
            <Col md={10}>
              <TransitionGroup>
                <CSSTransition
                  key={location.key}
                  nodeRef={nodeRef}       // <-- pass ref here
                  timeout={300}
                  classNames="fade"
                  unmountOnExit
                >
                  {/* Attach the ref to this wrapper div */}
                  <div ref={nodeRef}>
                    <Routes location={location}>
                      <Route path="/" element={<Home />} />
                      <Route path="/onboard/:role" element={<Onboarding />} />
                      <Route path="/marketplace" element={<Marketplace />} />
                      <Route path="/match" element={<MatchDashboard />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/settings" element={<Settings />} />
                    </Routes>
                  </div>
                </CSSTransition>
              </TransitionGroup>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
