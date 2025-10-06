import { NavLink } from "react-router-dom";
export default function Sidebar(){
  const link = ({isActive}) => ({ className: isActive ? "active" : "" });
  return (<div className="sidebar">
    <h2>Modules</h2>
    <NavLink to="/logbook" end style={{display:'block'}} className={link}>Logbook</NavLink>
    <NavLink to="/sleep" style={{display:'block'}} className={link}>Sleep</NavLink>
    <NavLink to="/medical" style={{display:'block'}} className={link}>Medical</NavLink>
    <NavLink to="/power" style={{display:'block'}} className={link}>Power</NavLink>
    <NavLink to="/comms" style={{display:'block'}} className={link}>Comms</NavLink>
  </div>);
}
