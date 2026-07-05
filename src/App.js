import { useState } from 'react';
import './App.css';
import Splash from './components/Splash';
import PlantLibrary from './components/PlantLibrary';
import PlantProfile from './components/PlantProfile';
import SymptomSelector from './components/SymptomSelector';
import DiagnosisResult from './components/DiagnosisResult';
import TreatmentTracker from './components/TreatmentTracker';
import AddPlant from './components/AddPlant';
import LogEntry from './components/LogEntry';
import Reminders from './components/Reminders';
import UserProfile from './components/UserProfile';

const initialPlants = [
  { id: 1, name: 'Monstera Deliciosa', location: 'Living room', nickname: 'Monty', status: 'Healthy', days: '2 days ago', photo: null, waterings: 12, treatments: 1, health: 98, timeline: [
    { date: 'Jun 12', event: 'Watered + fertilized', status: 'Recovered', color: '#4A7C59' },
    { date: 'Jun 5', event: 'Routine checkup', status: 'Healthy', color: '#4A7C59' },
  ]},
  { id: 2, name: 'Pothos Golden', location: 'Bedroom', nickname: 'Goldie', status: 'Needs Attention', days: '5 days ago', photo: null, waterings: 8, treatments: 3, health: 65, timeline: [
    { date: 'Jun 12', event: 'Yellow leaves noticed', status: 'Needs Attention', color: '#E8A33D' },
    { date: 'Jun 5', event: 'Watered', status: 'Healthy', color: '#4A7C59' },
  ]},
  { id: 3, name: 'Snake Plant', location: 'Office', nickname: 'Snakey', status: 'Healthy', days: '1 day ago', photo: null, waterings: 6, treatments: 0, health: 95, timeline: [
    { date: 'Jun 10', event: 'Watered', status: 'Healthy', color: '#4A7C59' },
  ]},
  { id: 4, name: 'Fiddle Leaf Fig', location: 'Balcony', nickname: 'Fiddy', status: 'Critical', days: '7 days ago', photo: null, waterings: 5, treatments: 6, health: 32, timeline: [
    { date: 'Jun 12', event: 'Root rot signs found', status: 'Critical', color: '#C9603C' },
    { date: 'Jun 5', event: 'Drooping noticed', status: 'Needs Attention', color: '#E8A33D' },
  ]},
];


function App() {
  const [screen, setScreen] = useState('splash');
  const [plants, setPlants] = useState(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [diagnosisResult, setDiagnosisResult] = useState(null);

  const handleSavePlant = (newPlant) => {
  const plantWithData = {
    ...newPlant,
    waterings: 0,
    treatments: 0,
    health: 100,
    timeline: [],
  };
  setPlants(prev => [...prev, plantWithData]);
  setScreen('library');
};

  const handleLogAction = (plantId, action) => {
  setPlants(prev => prev.map(p => {
    if (p.id !== plantId) return p;

    const newHealth = action === 'water'
      ? Math.min(100, p.health + 3)
      : Math.min(100, p.health + 5);

    const newStatus =
      newHealth >= 80 ? 'Healthy' :
      newHealth >= 40 ? 'Needs Attention' : 'Critical';

    return {
      ...p,
      waterings: action === 'water' ? p.waterings + 1 : p.waterings,
      treatments: action === 'treat' ? p.treatments + 1 : p.treatments,
      health: newHealth,
      status: newStatus,
      timeline: p.timeline,
    };
  }));
};
 
const handleSaveEntry = (plantId, entry) => {
  setPlants(prev => prev.map(p => {
    if (p.id !== plantId) return p;
    const newHealth = Math.min(100, Math.max(0, p.health + entry.healthChange));
    const newStatus =
      newHealth >= 80 ? 'Healthy' :
      newHealth >= 40 ? 'Needs Attention' : 'Critical';
    return {
      ...p,
      health: newHealth,
      status: newStatus,
      timeline: [entry, ...p.timeline],
    };
  }));
  setScreen('profile');
};

const handleDeleteEntry = (plantId, entryIndex) => {
  setPlants(prev => prev.map(p => {
    if (p.id !== plantId) return p;
    const newTimeline = p.timeline.filter((_, i) => i !== entryIndex);
    return { ...p, timeline: newTimeline };
  }));
};

const handleNavigation = (tab) => {
  if (tab === 'library') setScreen('library');
  if (tab === 'diagnose') setScreen('symptoms');
  if (tab === 'reminders') setScreen('reminders');
  if (tab === 'profile') setScreen('userprofile');
};

  return (
    <div className="app">
      {screen === 'splash' && (
        <Splash onFinish={() => setScreen('library')} />
      )}
      {screen === 'library' && (
        <PlantLibrary
          plants={plants}
          onSelectPlant={(plant) => {
            setSelectedPlant(plant);
            setScreen('profile');
          }}
          onAddPlant={() => setScreen('addplant')}
          onNavigate={handleNavigation}
        />
      )}
      {screen === 'addplant' && (
        <AddPlant
          onBack={() => setScreen('library')}
          onSave={handleSavePlant}
        />
      )}
      {screen === 'profile' && (
        <PlantProfile
          plant={plants.find(p => p.id === selectedPlant?.id)}
          onBack={() => setScreen('library')}
          onDiagnose={() => setScreen('symptoms')}
          onLogAction={(action) => handleLogAction(selectedPlant?.id, action)}
          onLogEntry={() => setScreen('logentry')}
          onDeleteEntry={(index) => handleDeleteEntry(selectedPlant?.id, index)}
          onNavigate={handleNavigation}
        />
      )}
      {screen === 'logentry' && (
        <LogEntry
          plant={plants.find(p => p.id === selectedPlant?.id)}
          onBack={() => setScreen('profile')}
          onSave={(entry) => handleSaveEntry(selectedPlant?.id, entry)}
        />
      )}
      {screen === 'symptoms' && (
        <SymptomSelector
          plant={selectedPlant}
          onBack={() => setScreen('profile')}
          onDiagnose={(symptoms) => {
            setSelectedSymptoms(symptoms);
            setScreen('diagnosis');
          }}
          onNavigate={handleNavigation}
        />
      )}
      {screen === 'diagnosis' && (
        <DiagnosisResult
          plant={selectedPlant}
          symptoms={selectedSymptoms}
          onBack={() => setScreen('symptoms')}
          onStartTreatment={(result) => {
            setDiagnosisResult(result);
            setScreen('treatment');
          }}
          onNavigate={handleNavigation}
        />
      )}
      {screen === 'treatment' && (
        <TreatmentTracker
          plant={selectedPlant}
          diagnosis={diagnosisResult}
          onBack={() => setScreen('diagnosis')}
          onNavigate={handleNavigation}
        />
      )}
      {screen === 'reminders' && (
        <Reminders onNavigate={handleNavigation} />
      )}
      {screen === 'userprofile' && (
        <UserProfile onNavigate={handleNavigation} />
      )}
    </div>
  );
}

export default App;