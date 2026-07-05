const diagnosisRules = [
  {
    symptoms: [6, 8],
    result: {
      mainDiagnosis: {
        name: 'Root Rot',
        confidence: 90,
        emoji: '🍄',
        description: 'Caused by overwatering or poor drainage. Roots become dark and mushy, unable to absorb nutrients properly.',
      },
      otherPossibilities: [
        { name: 'Fungal Infection', desc: 'Mold in soggy soil', percent: 55 },
        { name: 'Nutrient Deficiency', desc: 'Roots cant absorb nutrients', percent: 35 },
        { name: 'Overwatering', desc: 'Soggy soil damage', percent: 20 },
      ],
      quickTip: 'Remove plant from pot immediately, trim dark mushy roots, and repot in fresh dry well-draining soil.',
    }
  },
  {
    symptoms: [1, 3],
    result: {
      mainDiagnosis: {
        name: 'Nutrient Deficiency',
        confidence: 85,
        emoji: '🌿',
        description: 'Lack of essential nutrients like iron or magnesium causes yellowing and drooping. The plant cannot produce enough chlorophyll.',
      },
      otherPossibilities: [
        { name: 'Overwatering', desc: 'Too much water blocking nutrients', percent: 50 },
        { name: 'Root Rot', desc: 'Roots unable to absorb', percent: 40 },
        { name: 'Poor Soil', desc: 'Depleted soil nutrients', percent: 30 },
      ],
      quickTip: 'Feed your plant with a balanced liquid fertilizer and ensure the soil pH is correct for nutrient absorption.',
    }
  },
  {
    symptoms: [2, 7],
    result: {
      mainDiagnosis: {
        name: 'Sun Damage',
        confidence: 88,
        emoji: '☀️',
        description: 'Direct harsh sunlight is scorching the leaves causing brown spots and bleached patches. Move the plant to indirect light immediately.',
      },
      otherPossibilities: [
        { name: 'Fungal Infection', desc: 'Brown spot disease', percent: 45 },
        { name: 'Bacterial Leaf Spot', desc: 'Water splashing on leaves', percent: 35 },
        { name: 'Heat Stress', desc: 'Temperature too high', percent: 25 },
      ],
      quickTip: 'Move plant away from direct sunlight immediately. Trim severely burned leaves and mist lightly in the morning.',
    }
  },
  {
    symptoms: [5, 4],
    result: {
      mainDiagnosis: {
        name: 'Pest Infestation',
        confidence: 87,
        emoji: '🦗',
        description: 'Insects like spider mites, aphids or fungus gnats are attacking your plant causing leaf drop and visible spots or webbing.',
      },
      otherPossibilities: [
        { name: 'Fungal Disease', desc: 'Secondary infection from pests', percent: 50 },
        { name: 'Root Damage', desc: 'Pests attacking roots too', percent: 40 },
        { name: 'Stress Response', desc: 'Plant reacting to damage', percent: 25 },
      ],
      quickTip: 'Isolate the plant immediately. Wipe leaves with neem oil solution and check soil for fungus gnats.',
    }
  },
  {
    symptoms: [1, 2],
    result: {
      mainDiagnosis: {
        name: 'Fungal Infection',
        confidence: 82,
        emoji: '🍂',
        description: 'A fungal disease is causing yellowing edges and brown spots on the leaves. This spreads quickly in humid conditions.',
      },
      otherPossibilities: [
        { name: 'Bacterial Infection', desc: 'Similar symptoms to fungal', percent: 55 },
        { name: 'Nutrient Deficiency', desc: 'Lack of magnesium', percent: 40 },
        { name: 'Overwatering', desc: 'Wet conditions breed fungus', percent: 35 },
      ],
      quickTip: 'Remove infected leaves immediately. Apply a copper-based fungicide and improve air circulation around the plant.',
    }
  },
  {
    symptoms: [3, 8],
    result: {
      mainDiagnosis: {
        name: 'Overwatering',
        confidence: 86,
        emoji: '💧',
        description: 'Too much water is suffocating the roots. The plant cannot breathe properly causing drooping despite wet soil.',
      },
      otherPossibilities: [
        { name: 'Root Rot', desc: 'Advanced overwatering stage', percent: 65 },
        { name: 'Poor Drainage', desc: 'Water not draining properly', percent: 45 },
        { name: 'Compacted Soil', desc: 'Soil not absorbing water', percent: 30 },
      ],
      quickTip: 'Stop watering immediately. Let soil dry out completely for 2 weeks. Check drainage holes are not blocked.',
    }
  },
];

const defaultResult = {
  mainDiagnosis: {
    name: 'General Plant Stress',
    confidence: 75,
    emoji: '🌱',
    description: 'Your plant is showing signs of stress from multiple possible causes. Environmental factors like temperature, humidity, or watering schedule may need adjustment.',
  },
  otherPossibilities: [
    { name: 'Watering Issues', desc: 'Too much or too little water', percent: 55 },
    { name: 'Light Problems', desc: 'Wrong light conditions', percent: 45 },
    { name: 'Nutrient Deficiency', desc: 'Soil needs refreshing', percent: 35 },
  ],
  quickTip: 'Check your watering schedule, ensure proper drainage, and make sure the plant gets appropriate indirect light.',
};

export function getDiagnosis(plantName, symptomIds) {
  for (const rule of diagnosisRules) {
    const matches = rule.symptoms.every(s => symptomIds.includes(s));
    if (matches) {
      return rule.result;
    }
  }
  return defaultResult;
}