import BottomNav from './BottomNav';
import './BottomNav.css';

function Reminders({ onNavigate }) {
  return (
    <div style={{ padding: '48px 20px' }}>
      <h1 style={{ fontFamily: 'Fraunces', color: '#2D3B2D', marginBottom: 8 }}>
        Reminders 🔔
      </h1>
      <p style={{ color: '#6B7A6B', fontSize: 14 }}>
        Watering and treatment reminders coming soon!
      </p>
      <div style={{ 
        marginTop: 40, 
        textAlign: 'center',
        color: '#6B7A6B' 
      }}>
        <p style={{ fontSize: 48 }}>⏰</p>
        <p style={{ marginTop: 12 }}>No reminders set yet</p>
      </div>
      <BottomNav active="reminders" onNavigate={onNavigate} />
    </div>
  );
}

export default Reminders;