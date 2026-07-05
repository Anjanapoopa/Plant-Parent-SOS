import { useState, useRef } from 'react';
import './AddPlant.css';

function AddPlant({ onBack, onSave }) {
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('Healthy');
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!name) {
      alert('Please enter a plant name!');
      return;
    }
    const newPlant = {
      id: Date.now(),
      name,
      nickname,
      location,
      status,
      photo,
      days: 'Just added',
    };
    onSave(newPlant);
  };

  return (
    <div className="addplant-screen">

      <div className="addplant-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2>Add New Plant</h2>
        <div style={{ width: 32 }} />
      </div>

      <div
        className="addplant-photo"
        onClick={() => fileInputRef.current.click()}
        style={{
          backgroundImage: photo ? `url(${photo})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {!photo && (
          <div className="addplant-photo-hint">
            <span style={{ fontSize: 40 }}>📷</span>
            <p>Tap to add photo</p>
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

      <div className="addplant-form">

        <div className="form-group">
          <label>Plant Name *</label>
          <input
            type="text"
            placeholder="e.g. Monstera Deliciosa"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Nickname</label>
          <input
            type="text"
            placeholder="e.g. Monty 🌿"
            value={nickname}
            onChange={e => setNickname(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            placeholder="e.g. Living room"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Health Status</label>
          <div className="status-chips">
            {['Healthy', 'Needs Attention', 'Critical'].map(s => (
              <span
                key={s}
                className={`status-chip ${status === s ? 'active' : ''}`}
                onClick={() => setStatus(s)}
                style={{
                  background: status === s ? (
                    s === 'Healthy' ? '#4A7C59' :
                    s === 'Needs Attention' ? '#E8A33D' : '#C9603C'
                  ) : 'white'
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

      </div>

      <button className="save-plant-btn" onClick={handleSave}>
        🌱 Save Plant
      </button>

    </div>
  );
}

export default AddPlant;