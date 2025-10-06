import { useEffect, useState } from "react";
import { fetchLogs, addLog, updateLog, deleteLog } from "../services/logbookAPI";

export default function Logbook(){
  const [logs,setLogs]=useState([]);
  const [form,setForm]=useState({title:"",content:"",author:""});
  const [editing,setEditing]=useState(null);

  const load = async()=> setLogs(await fetchLogs());
  useEffect(()=>{load()},[]);

  const submit = async(e)=>{
    e.preventDefault();
    if(editing){
      await updateLog(editing.id, form);
      setEditing(null);
    }else{
      await addLog(form);
    }
    setForm({title:"",content:"",author:""});
    load();
  };

  const startEdit=(log)=>{ setEditing(log); setForm({title:log.title, content: log.content, author: log.author}); };
  const cancelEdit=()=>{ setEditing(null); setForm({title:"",content:"",author:""}); };
  const remove=async(id)=>{ if(confirm("Delete this entry?")){ await deleteLog(id); load(); } };

  return (<div>
    <div className="card">
      <h2>{editing? "Edit Log Entry" : "New Log Entry"}</h2>
      <form onSubmit={submit} className="row">
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/>
        <input placeholder="Author" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} required/>
        <textarea placeholder="Content" value={form.content} onChange={e=>setForm({...form,content:e.target.value})} rows={4} required/>
        <div className="row" style={{gap:'.5rem'}}>
          <button type="submit">{editing? "Save Changes":"Add Log"}</button>
          {editing && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>
    </div>

    <div className="card">
      <h2>Entries</h2>
      <table>
        <thead><tr><th>Title</th><th>Author</th><th>Created</th><th>Actions</th></tr></thead>
        <tbody>
          {logs.map(l=>(
            <tr key={l.id}>
              <td>{l.title}</td>
              <td>{l.author}</td>
              <td>{new Date(l.created_at).toLocaleString()}</td>
              <td>
                <button onClick={()=>startEdit(l)}>Edit</button>
                <button className="secondary" onClick={()=>remove(l.id)} style={{marginLeft:'.5rem'}}>Delete</button>
              </td>
            </tr>
          ))}
          {logs.length===0 && <tr><td colSpan="4">No entries yet. Add one above.</td></tr>}
        </tbody>
      </table>
    </div>
  </div>);
}
