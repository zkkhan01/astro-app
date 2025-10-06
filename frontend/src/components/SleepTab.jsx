import React from 'react';

function SleepTab() {
  const mockData = [
    { day: 1, hours: 6, quality: "Good" },
    { day: 2, hours: 5, quality: "Fair" },
    { day: 3, hours: 7, quality: "Excellent" },
  ];

  return (
    <div>
      <h2>Sleep Data</h2>
      <ul>
        {mockData.map((entry, i) => (
          <li key={i}>
            Day {entry.day}: Slept {entry.hours} hours ({entry.quality})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SleepTab;

