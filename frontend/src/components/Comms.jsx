import { useState } from "react";
export default function Comms(){
  const [msgs,setMsgs]=useState([{id:1,from:"Mission Control",text:"All systems nominal."}]);
  const [form,setForm]=useState({from:"Crew",text:""});
  const send=(e)=>{e.preventDefault(); if(!form.text.trim()) return; setMsgs([...msgs,{id:Date.now(),from:form.from,text:form.text}]); setForm({...form,text:""});};
  return (<div>
    <div className="card"><h2>Send Message (Demo)</h2>
      <form onSubmit={send} className="row">
        <input placeholder="From" value={form.from} onChange={e=>setForm({...form,from:e.target.value})} required/>
        <input placeholder="Message" value={form.text} onChange={e=>setForm({...form,text:e.target.value})} required/>
        <button>Send</button>
      </form>
    </div>
    <div className="card"><h2>Recent Messages</h2>
      <ul>{msgs.map(m=>(<li key={m.id}><b>{m.from}:</b> {m.text}</li>))}</ul>
      <p style={{opacity:.7}}>Hook this to the backend later to persist comms.</p>
    </div>
  </div>);
}
