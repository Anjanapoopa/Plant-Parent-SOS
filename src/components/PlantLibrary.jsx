import React, { useState } from 'react';
import './PlantLibrary.css';
import BottomNav from './BottomNav';
import './BottomNav.css';

const badgeColor = {
  'Healthy': '#4A7C59',
  'Needs Attention': '#E8A33D',
  'Critical': '#C9603C',
};

function PlantCard({ plant, onSelectPlant }) {
  return (
    <div className="plant-card" onClick={() => onSelectPlant(plant)}>
      <div
        className="plant-photo"
        style={{
          backgroundImage: plant.photo ? `url(${plant.photo})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {!plant.photo && <span className="photo-placeholder-icon">🌿</span>}
        <span className="badge" style={{ background: badgeColor[plant.status] }}>
          {plant.status}
        </span>
      </div>
      <div className="plant-info">
        <h3>{plant.name}</h3>
        <p className="location">{plant.location}</p>
        <p className="days">{plant.days}</p>
      </div>
    </div>
  );
}

function PlantLibrary({ plants, onSelectPlant, onAddPlant, onNavigate }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === 'All' || plant.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const needsCount = plants.filter(p => p.status === 'Needs Attention').length;
  const criticalCount = plants.filter(p => p.status === 'Critical').length;

  return (
    <div className="library">

      <div className="header">
        <div>
          <h1>My Plants 🌿</h1>
          <p>{plants.length} plants · {needsCount + criticalCount} needs attention</p>
        </div>
      </div>

      <div className="search-row">
        <input
          type="text"
          placeholder="Search plants..."
          className="search-bar"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="chips">
        {['All', 'Healthy', 'Needs Attention', 'Critical'].map(filter => (
          <span
            key={filter}
            className={`chip ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </span>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: 48 }}>🌱</p>
          <p style={{ color: '#6B7A6B', marginTop: 12 }}>No plants found</p>
        </div>
      ) : (
        <div className="plant-grid">
          {filtered.map(plant => (
            <PlantCard key={plant.id} plant={plant} onSelectPlant={onSelectPlant} />
          ))}
        </div>
      )}

      <button className="fab" onClick={onAddPlant}>+</button>
      <BottomNav active="library" onNavigate={onNavigate} />
    </div>
  );
}

export default PlantLibrary;