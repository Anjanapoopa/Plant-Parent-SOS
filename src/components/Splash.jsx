import React, { useEffect } from 'react';
import './Splash.css';

function Splash({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash">
      <div className="splash-bg-circle c1"/>
      <div className="splash-bg-circle c2"/>
      <div className="splash-bg-circle c3"/>

      <div className="splash-center">
        <div className="splash-logo">
          <span className="splash-icon">🌿</span>
        </div>
        <h1 className="splash-title">Plant Parent</h1>
        <h1 className="splash-sos">SOS</h1>
        <p className="splash-tagline">Diagnose. Treat. Recover.</p>
      </div>

      <p className="splash-footer">Smart plant care in your pocket</p>
    </div>
  );
}

export default Splash;