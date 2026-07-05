import { useState } from 'react';
import BottomNav from './BottomNav';
import './BottomNav.css';
import './TreatmentTracker.css';

const treatmentPlans = {
  'Root Rot': [
    { id: 1, task: 'Remove plant from pot', sub: 'Gently shake off old soil', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Trim rotted roots', sub: 'Cut dark mushy parts', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 3, task: 'Repot in fresh soil', sub: 'Use well-draining mix', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 4, task: 'Reduce watering', sub: 'Wait 2 weeks', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
  'Nutrient Deficiency': [
    { id: 1, task: 'Test soil pH', sub: 'Use a soil pH meter', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Apply liquid fertilizer', sub: 'Balanced NPK formula', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 3, task: 'Repot if needed', sub: 'Fresh nutrient-rich soil', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
    { id: 4, task: 'Monitor new growth', sub: 'Check for improvement', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
  'Sun Damage': [
    { id: 1, task: 'Move to indirect light', sub: 'Away from direct sun', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Trim burned leaves', sub: 'Remove severely damaged', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 3, task: 'Mist leaves lightly', sub: 'Morning misting only', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
    { id: 4, task: 'Monitor recovery', sub: 'New growth in 2-3 weeks', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
  'Pest Infestation': [
    { id: 1, task: 'Isolate the plant', sub: 'Keep away from others', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Apply neem oil', sub: 'Mix with water and spray', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 3, task: 'Wipe all leaves', sub: 'Remove eggs and pests', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 4, task: 'Repeat treatment', sub: 'Every 3 days for 2 weeks', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
  'Fungal Infection': [
    { id: 1, task: 'Remove infected leaves', sub: 'Use clean scissors', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Apply fungicide', sub: 'Copper-based spray', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 3, task: 'Improve air flow', sub: 'Space plants apart', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
    { id: 4, task: 'Reduce humidity', sub: 'Avoid misting for now', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
  'Overwatering': [
    { id: 1, task: 'Stop watering now', sub: 'Let soil dry completely', done: true, badge: 'Done', badgeColor: '#4A7C59' },
    { id: 2, task: 'Check drainage holes', sub: 'Clear any blockages', done: false, badge: 'Today', badgeColor: '#E8A33D' },
    { id: 3, task: 'Aerate the soil', sub: 'Use a stick to poke holes', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
    { id: 4, task: 'Resume watering', sub: 'Only when topsoil is dry', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  ],
};

const defaultPlan = [
  { id: 1, task: 'Check watering schedule', sub: 'Adjust as needed', done: false, badge: 'Today', badgeColor: '#E8A33D' },
  { id: 2, task: 'Inspect for pests', sub: 'Check under leaves', done: false, badge: 'Today', badgeColor: '#E8A33D' },
  { id: 3, task: 'Check light conditions', sub: 'Ensure proper light', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
  { id: 4, task: 'Monitor for changes', sub: 'Check daily for a week', done: false, badge: 'Upcoming', badgeColor: '#9E9E9E' },
];

const historyByDiagnosis = {
  'Root Rot': [
    { date: 'Jun 27', event: 'Watered with diluted fungicide', result: 'Improved', color: '#4A7C59' },
    { date: 'Jun 25', event: 'Removed affected roots', result: 'Completed', color: '#4A7C59' },
    { date: 'Jun 23', event: 'First diagnosis', result: 'Critical', color: '#C9603C' },
  ],
  'Pest Infestation': [
    { date: 'Jun 27', event: 'Applied neem oil spray', result: 'Improved', color: '#4A7C59' },
    { date: 'Jun 25', event: 'Isolated plant', result: 'Completed', color: '#4A7C59' },
    { date: 'Jun 23', event: 'Pest infestation found', result: 'Critical', color: '#C9603C' },
  ],
};

const defaultHistory = [
  { date: 'Jun 27', event: 'Treatment started', result: 'In Progress', color: '#E8A33D' },
  { date: 'Jun 25', event: 'Symptoms noticed', result: 'Monitoring', color: '#E8A33D' },
  { date: 'Jun 23', event: 'First diagnosis', result: 'Pending', color: '#9E9E9E' },
];

function TreatmentTracker({ plant, diagnosis, onBack, onNavigate }) {
  const diagnosisName = diagnosis?.mainDiagnosis?.name || 'General Stress';
  const emoji = diagnosis?.mainDiagnosis?.emoji || '🌱';
  const tip = diagnosis?.quickTip || '';

  const [tasks, setTasks] = useState(
    treatmentPlans[diagnosisName] || defaultPlan
  );

  const history = historyByDiagnosis[diagnosisName] || defaultHistory;

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? {
        ...t,
        done: !t.done,
        badge: !t.done ? 'Done' : 'Today',
        badgeColor: !t.done ? '#4A7C59' : '#E8A33D'
      } : t
    ));
  };

  const doneCount = tasks.filter(t => t.done).length;
  const progress = Math.round((doneCount / tasks.length) * 100);

  return (
    <div className="treatment-screen">

      <div className="treatment-topbar">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="treatment-titles">
          <h2>Treatment Plan</h2>
          <p>🌿 {plant?.name}</p>
        </div>
        <div style={{ width: 32 }} />
      </div>

      <div className="diagnosis-strip">
        <p className="strip-title">{emoji} Treating: {diagnosisName}</p>
        <p className="strip-sub">Started Jun 29 · Day 1 of 7</p>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-label">Recovery Progress</span>
          <span className="progress-percent">{progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {tip ? (
        <div className="tip-card-treatment">
          <p className="tip-title">💡 Quick Tip</p>
          <p className="tip-desc">{tip}</p>
        </div>
      ) : null}

      <p className="section-title">Today's Tasks</p>

      <div className="tasks">
        {tasks.map(t => (
          <div className="task-row" key={t.id} onClick={() => toggleTask(t.id)}>
            <div className={`checkbox ${t.done ? 'checked' : ''}`}>
              {t.done && <span>✓</span>}
            </div>
            <div className="task-info">
              <span className="task-name" style={{ textDecoration: t.done ? 'line-through' : 'none' }}>
                {t.task}
              </span>
              <span className="task-sub">{t.sub}</span>
            </div>
            <span className="task-badge" style={{ background: t.badgeColor }}>
              {t.badge}
            </span>
          </div>
        ))}
      </div>

      <p className="section-title">Treatment History</p>

      <div className="history">
        {history.map((h, i) => (
          <div className="history-row" key={i}>
            <span className="history-date">{h.date}</span>
            <span className="history-event">{h.event}</span>
            <span className="history-badge" style={{ background: h.color }}>
              {h.result}
            </span>
          </div>
        ))}
      </div>

      <button className="recover-btn">
        🌱 Mark as Recovered
      </button>

      <BottomNav active="library" onNavigate={onNavigate} />
    </div>
  );
}

export default TreatmentTracker;