import React, { useState } from "react";
import Spline from "@splinetool/react-spline";
import "./home.css";
import { FaSquareFull } from "react-icons/fa";
import LiveClockUpdate from "../../components/LiveClockUpdate/LiveClockUpdate";
import Equilibrium from "../../components/Equilibrium/Equilibrium";
import Manifesto from "../../components/Manifesto/Manifesto";

const Home = () => {
  const [balance, setBalance] = useState(50);

  const handleBalanceChange = (val) => {
    setBalance(val);
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          opacity: 1, // Always show the incredible background
          transition: "opacity 0.5s",
        }}
      >
        <Spline scene="https://prod.spline.design/BNaurVSeS57NeyWI/scene.splinecode" />
      </div>

      <div className="duality-container">
        {/* Split Background Visuals */}
        <div className="duality-split">
          <div
            className="split-side side-light"
            style={{ flex: 1 - (balance / 100) }}
          />
          <div
            className="split-side side-dark"
            style={{ flex: balance / 100 }}
          />
        </div>

        {/* Content Overlay */}
        <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
          <div className="hero-header" style={{ mixBlendMode: "difference", color: "#fff" }}>
            <h1 className="duality-title">LUZ</h1>
            <h1 className="duality-title">Y</h1>
            <h1 className="duality-title">OSCURIDAD</h1>
            <p style={{ marginTop: "20px", letterSpacing: "5px", textTransform: "uppercase" }}>
              EL EQUILIBRIO PERFECTO
            </p>
          </div>

          <div className="home-logo">
            <FaSquareFull size="16px" style={{ color: "#fff", mixBlendMode: "difference" }} />
          </div>

          <div className="live-clock" style={{ mixBlendMode: "difference", color: "#fff" }}>
            <LiveClockUpdate />
          </div>
        </div>
      </div>

      <Equilibrium onBalanceChange={handleBalanceChange} />
    </>
  );
};

export default Home;
