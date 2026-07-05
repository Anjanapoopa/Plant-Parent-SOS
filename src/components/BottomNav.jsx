function BottomNav({ active, onNavigate }) {
  const tabs = [
    { id: 'library', icon: '🌿', label: 'Library' },
    { id: 'diagnose', icon: '🔍', label: 'Diagnose' },
    { id: 'reminders', icon: '🔔', label: 'Reminders' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <div className="bottom-nav">
      {tabs.map(tab => (
        <div
          key={tab.id}
          className={`nav-tab ${active === tab.id ? 'nav-active' : ''}`}
          onClick={() => onNavigate && onNavigate(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </div>
      ))}
    </div>
  );
}

export default BottomNav;