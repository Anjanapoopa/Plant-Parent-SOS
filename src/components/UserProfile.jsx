import BottomNav from './BottomNav';
import './BottomNav.css';

function UserProfile({ onNavigate }) {
  return (
    <div style={{ padding: '48px 20px' }}>
      <h1 style={{ fontFamily: 'Fraunces', color: '#2D3B2D', marginBottom: 8 }}>
        Profile 👤
      </h1>
      <div style={{
        background: 'white',
        borderRadius: 16,
        padding: 20,
        marginTop: 20,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      }}>
        <div style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          background: '#4A7C59',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 32,
          margin: '0 auto 16px'
        }}>🌿</div>
        <p style={{ textAlign: 'center', fontWeight: 600, fontSize: 18, color: '#2D3B2D' }}>
          Plant Parent
        </p>
        <p style={{ textAlign: 'center', color: '#6B7A6B', fontSize: 14, marginTop: 4 }}>
          plant.parent@email.com
        </p>
      </div>

      <div style={{
        background: 'white',
        borderRadius: 16,
        padding: 20,
        marginTop: 16,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      }}>
        <p style={{ fontWeight: 600, color: '#2D3B2D', marginBottom: 12 }}>App Settings</p>
        {['Notifications', 'Dark Mode', 'Language', 'About'].map(item => (
          <div key={item} style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 0',
            borderBottom: '1px solid #F0F0F0',
            color: '#2D3B2D',
            fontSize: 14
          }}>
            <span>{item}</span>
            <span style={{ color: '#6B7A6B' }}>›</span>
          </div>
        ))}
      </div>

      <BottomNav active="profile" onNavigate={onNavigate} />
    </div>
  );
}

export default UserProfile;