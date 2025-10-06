
import React from 'react';

function MedicalTab() {
  const mockVitals = {
    heartRate: 72,
    bloodPressure: "120/80",
    oxygen: "98%",
    temperature: "36.7°C"
  };

  return (
    <div>
      <h2>Medical Vitals</h2>
      <p>❤️ Heart Rate: {mockVitals.heartRate} bpm</p>
      <p>🩸 Blood Pressure: {mockVitals.bloodPressure}</p>
      <p>🫁 Oxygen Saturation: {mockVitals.oxygen}</p>
      <p>🌡️ Temperature: {mockVitals.temperature}</p>
    </div>
  );
}

export default MedicalTab;
