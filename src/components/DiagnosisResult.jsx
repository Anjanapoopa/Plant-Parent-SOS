import { useState } from 'react';
import BottomNav from './BottomNav';
import './BottomNav.css';
import './DiagnosisResult.css';
import { getDiagnosis } from '../utils/Diagnose';

const percentColors = (p) => {
  if (p >= 60) return '#E8A33D';
  if (p >= 40) return '#9E9E9E';
  return '#BDBDBD';
};

function DiagnosisResult({ plant, symptoms, onBack, onStartTreatment, onNavigate }) {
  const [result] = useState(() => getDiagnosis(plant?.name, symptoms));

  return (
    <div className="diagnosis-screen">

      <div className="diagnosis-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2>Diagnosis Result</h2>
        <div style={{ width: 32 }} />
      </div>

      <div className="result-header">
        <p className="result-title">We found a likely cause 🔍</p>
        <p className="result-sub">Based on {symptoms.length} symptoms selected</p>
      </div>

      <div className="main-diagnosis">
        <div className="main-top">
          <span className="main-emoji">{result.mainDiagnosis.emoji}</span>
          <div>
            <h3>{result.mainDiagnosis.name}</h3>
            <span className="confidence-badge">
              {result.mainDiagnosis.confidence}% match
            </span>
          </div>
        </div>
        <div className="divider" />
        <p className="main-desc">{result.mainDiagnosis.description}</p>
      </div>

      <p className="section-title">Other Possibilities</p>

      <div className="possibilities">
        {result.otherPossibilities.map((p, i) => (
          <div className="possibility-row" key={i}>
            <span className="possibility-emoji">🟡</span>
            <div className="possibility-info">
              <span className="possibility-name">{p.name}</span>
              <span className="possibility-desc">{p.desc}</span>
            </div>
            <span className="percent-badge" style={{ background: percentColors(p.percent) }}>
              {p.percent}%
            </span>
          </div>
        ))}
      </div>

      <div className="tip-card">
        <p className="tip-title">💡 Quick Tip</p>
        <p className="tip-desc">{result.quickTip}</p>
      </div>

      <button className="treatment-btn" onClick={() => onStartTreatment(result)}>
        Start Treatment →
      </button>

      <BottomNav active="diagnose" onNavigate={onNavigate} />
    </div>
  );
}

export default DiagnosisResult;