import React, { useEffect, useState } from 'react';
import axios from 'axios';

function LogbookTab() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get('/api/logbook')   // or some URL
      .then(response => setLogs(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h2>Logbook</h2>
      {logs.length > 0 ? (
        <ul>
          {logs.map((log, i) => <li key={i}>{log}</li>)}
        </ul>
      ) : (
        <p>No logs yet.</p>
      )}
    </div>
  );
}

export default LogbookTab;
