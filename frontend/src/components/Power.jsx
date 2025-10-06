import React, { useState, useEffect } from "react";

export default function Power() {
  const [usage, setUsage] = useState(42.3);

  useEffect(() => {
    const t = setInterval(() => {
      setUsage((u) =>
        Math.max(
          20,
          Math.min(80, Number((u + (Math.random() * 4 - 2)).toFixed(1)))
        )
      );
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <div className="card">
        <h2>Power Overview</h2>
        <p>
          Current Station Usage: <b>{usage} kW</b>
        </p>
      </div>
    </div>
  );
}
