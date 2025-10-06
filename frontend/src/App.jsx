import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Logbook from "./components/Logbook";
import Sleep from "./components/Sleep";
import Medical from "./components/Medical";
import Power from "./components/Power";
import Comms from "./components/Comms";
import "./styles/app.css";

export default function App(){
  return (<div className="app">
    <Sidebar />
    <div className="main">
      <Routes>
        <Route path="/" element={<Navigate to="/logbook" replace/>} />
        <Route path="/logbook" element={<Logbook/>} />
        <Route path="/sleep" element={<Sleep/>} />
        <Route path="/medical" element={<Medical/>} />
        <Route path="/power" element={<Power/>} />
        <Route path="/comms" element={<Comms/>} />
      </Routes>
    </div>
  </div>);
}
