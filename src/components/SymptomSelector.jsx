import { useState } from 'react';
import BottomNav from './BottomNav';
import './BottomNav.css';
import './SymptomSelector.css';

const symptoms = [
  { id: 1, emoji: '🍂', label: 'Yellowing Leaves', sub: 'Edges or whole leaf' },
  { id: 2, emoji: '🤎', label: 'Brown Spots', sub: 'Dry or mushy' },
  { id: 3, emoji: '😔', label: 'Drooping', sub: 'Wilting or limp' },
  { id: 4, emoji: '🍁', label: 'Leaf Drop', sub: 'Falling off' },
  { id: 5, emoji: '🦗', label: 'Pest Signs', sub: 'Spots or webbing' },
  { id: 6, emoji: '🌑', label: 'Root Rot', sub: 'Dark mushy roots' },
  { id: 7, emoji: '☀️', label: 'Sun Damage', sub: 'Bleached patches' },
  { id: 8, emoji: '💧', label: 'Overwatering', sub: 'Soggy soil' },
];

function SymptomSelector({ plant, onBack, onDiagnose, onNavigate }) {
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="symptom-screen">

      <div className="symptom-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="symptom-titles">
          <h2>What do you see?</h2>
          <p>Tap all symptoms that apply</p>
        </div>
        <div style={{ width: 32 }} />
      </div>

      <div className="plant-strip">
        🌿 {plant?.name}
      </div>

      <div className="symptom-grid">
        {symptoms.map(s => (
          <div
            key={s.id}
            className={`symptom-tile ${selected.includes(s.id) ? 'selected' : ''}`}
            onClick={() => toggle(s.id)}
          >
            <span className="symptom-emoji">{s.emoji}</span>
            <span className="symptom-label">{s.label}</span>
            <span className="symptom-sub">{s.sub}</span>
          </div>
        ))}
      </div>

      <button
        className="find-btn"
        disabled={selected.length === 0}
        onClick={() => onDiagnose(selected)}
      >
        Find Diagnosis → ({selected.length} selected)
      </button>

      <BottomNav active="diagnose" onNavigate={onNavigate} />
    </div>
  );
}

export default SymptomSelector;