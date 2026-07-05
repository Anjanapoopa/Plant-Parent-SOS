import { useState } from 'react';
import './LogEntry.css';

const badges = [
  { label: 'Healthy', color: '#4A7C59', healthChange: +5 },
  { label: 'Watered', color: '#4A7C59', healthChange: +3 },
  { label: 'Treated', color: '#4A7C59', healthChange: +5 },
  { label: 'Needs Attention', color: '#E8A33D', healthChange: -10 },
  { label: 'Yellow Leaves', color: '#E8A33D', healthChange: -8 },
  { label: 'Drooping', color: '#E8A33D', healthChange: -8 },
  { label: 'Brown Spots', color: '#C9603C', healthChange: -15 },
  { label: 'Critical', color: '#C9603C', healthChange: -20 },
  { label: 'Root Rot', color: '#C9603C', healthChange: -25 },
];

function LogEntry({ plant, onBack, onSave }) {
  const [note, setNote] = useState('');
  const [selectedBadge, setSelectedBadge] = useState(null);

  const handleSave = () => {
    if (!note) {
      alert('Please enter a note!');
      return;
    }
    if (!selectedBadge) {
      alert('Please select a badge!');
      return;
    }

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });

    const entry = {
      date: today,
      event: note,
      status: selectedBadge.label,
      color: selectedBadge.color,
      healthChange: selectedBadge.healthChange,
    };

    onSave(entry);
  };

  return (
    <div className="logentry-screen">

      <div className="logentry-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2>Log Entry</h2>
        <div style={{ width: 32 }} />
      </div>

      <div className="logentry-plant">
        🌿 {plant?.name}
      </div>

      <div className="logentry-form">

        <div className="form-group">
          <label>What did you observe?</label>
          <textarea
            placeholder="e.g. Yellow leaves noticed on lower stems, soil feels dry..."
            value={note}
            onChange={e => setNote(e.target.value)}
            rows={4}
          />
        </div>

        <div className="form-group">
          <label>Select a badge</label>
          <p className="badge-hint">
            Positive badges increase health score, negative ones decrease it
          </p>
          <div className="badge-grid">
            {badges.map((b, i) => (
              <div
                key={i}
                className={`badge-option ${selectedBadge?.label === b.label ? 'selected' : ''}`}
                onClick={() => setSelectedBadge(b)}
                style={{
                  borderColor: selectedBadge?.label === b.label ? b.color : '#E0E0E0',
                  background: selectedBadge?.label === b.label ? b.color + '22' : 'white'
                }}
              >
                <span
                  className="badge-pill"
                  style={{ background: b.color }}
                >
                  {b.label}
                </span>
                <span className="badge-change" style={{
                  color: b.healthChange > 0 ? '#4A7C59' : '#C9603C'
                }}>
                  {b.healthChange > 0 ? `+${b.healthChange}` : b.healthChange}%
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <button className="save-entry-btn" onClick={handleSave}>
        💾 Save Entry
      </button>

    </div>
  );
}

export default LogEntry;