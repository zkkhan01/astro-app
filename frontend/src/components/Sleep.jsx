import { useState } from "react";
export default function Sleep(){
  const [data,setData]=useState([
    { id:1, astronaut:"Alice", hours:7.6, quality:"Good" },
    { id:2, astronaut:"Bob", hours:5.8, quality:"Poor" }
  ]);
  const [form,setForm]=useState({astronaut:"",hours:"",quality:""});
  const add=(e)=>{e.preventDefault(); setData([{id:Date.now(), astronaut:form.astronaut, hours:Number(form.hours), quality:form.quality}, ...data]); setForm({astronaut:"",hours:"",quality:""});};
  return (<div>
    <div className="card"><h2>Add Sleep</h2>
      <form onSubmit={add} className="row">
        <input placeholder="Astronaut" value={form.astronaut} onChange={e=>setForm({...form,astronaut:e.target.value})} required/>
        <input type="number" step="0.1" placeholder="Hours" value={form.hours} onChange={e=>setForm({...form,hours:e.target.value})} required/>
        <select value={form.quality} onChange={e=>setForm({...form,quality:e.target.value})} required>
          <option value="">Quality</option><option>Good</option><option>Okay</option><option>Poor</option>
        </select>
        <button>Add</button>
      </form>
    </div>
    <div className="card"><h2>Recent Sleep</h2>
      <table><thead><tr><th>Astronaut</th><th>Hours</th><th>Quality</th></tr></thead>
      <tbody>{data.map(r=><tr key={r.id}><td>{r.astronaut}</td><td>{r.hours}</td><td><span className="badge">{r.quality}</span></td></tr>)}</tbody></table>
    </div>
  </div>);
}
