import { useRef, useState } from 'react';
import BottomNav from './BottomNav';
import './BottomNav.css';
import './PlantProfile.css';

const badgeColor = {
  'Healthy': '#4A7C59',
  'Needs Attention': '#E8A33D',
  'Critical': '#C9603C',
};


function PlantProfile({ plant, onBack, onDiagnose, onLogAction, onLogEntry, onDeleteEntry, onNavigate }) {
  const [photo, setPhoto] = useState(plant?.photo || null);
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };


  return (

    
    <div className="profile">

      <div className="profile-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="topbar-title">{plant?.name}</span>
        <span className="more-btn">•••</span>
      </div>

      <div
        className="profile-photo"
        onClick={() => fileInputRef.current.click()}
        style={{
          backgroundImage: photo ? `url(${photo})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          cursor: 'pointer'
        }}
      >
        
        {!photo && (
          <div className="photo-upload-hint">
            <span style={{ fontSize: 32 }}>📷</span>
            <p style={{ color: 'white', fontSize: 13, marginTop: 8 }}>
              Tap to add photo
            </p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handlePhotoChange}
          style={{ display: 'none' }}
        />
        
        
      </div>

      <div className="profile-card">
        <div className="profile-card-top">
          <div>
            <h2>{plant?.name}</h2>
            <p className="nickname">
              {plant?.nickname || 'No nickname yet'} 🌿
            </p>
            <p className="since">
              📍 {plant?.location || 'No location'} · Since Jan 2024
            </p>
          </div>
          <span
            className="badge"
            style={{ background: badgeColor[plant?.status] }}
          >
            {plant?.status}
          </span>
        </div>
      </div>

      <div className="stats-row">
  <div className="stat-box">
    <span className="stat-num">{plant?.waterings ?? 0}</span>
    <span className="stat-label">Waterings</span>
  </div>
  <div className="stat-box">
    <span className="stat-num">{plant?.treatments ?? 0}</span>
    <span className="stat-label">Treatments</span>
  </div>
  <div className="stat-box">
    <span className="stat-num">{plant?.health ?? 100}%</span>
    <span className="stat-label">Health Score</span>
  </div>
</div>

<div className="log-buttons">
  <button className="log-btn water" onClick={() => onLogAction('water')}>
    💧 Log Watering
  </button>
  <button className="log-btn treat" onClick={() => onLogAction('treat')}>
    🌿 Log Treatment
  </button>
</div>
<button className="log-entry-btn" onClick={onLogEntry}>
  📝 Add Timeline Entry
</button>

      <div className="section-title">Health Timeline</div>

{plant.timeline.slice(0, 10).map((entry, i) => (
  <div className="timeline-entry" key={i}>
    <div className="timeline-dot" style={{ background: entry.color }} />
    <div className="timeline-content">
      <span className="timeline-date">{entry.date}</span>
      <span className="timeline-event">{entry.event}</span>
    </div>
    <span className="timeline-badge" style={{ background: entry.color }}>
      {entry.status}
    </span>
    <button
      className="delete-entry"
      onClick={() => onDeleteEntry(i)}
    >
      ✕
    </button>
  </div>
))}

      <button className="diagnose-btn" onClick={onDiagnose}>
        🔍 Diagnose Now
      </button>

      <BottomNav active="library" onNavigate={onNavigate} />
    </div>
  );
}

export default PlantProfile;