export default function Medical(){
  const vitals=[
    { metric:"Heart Rate", value:"72 bpm" },
    { metric:"SpO₂", value:"98%" },
    { metric:"BP", value:"118/76" },
    { metric:"Temp", value:"36.8 °C" }
  ];
  return (<div>
    <div className="card"><h2>Vitals (Demo)</h2>
      <div className="row">{vitals.map(v=>(<div key={v.metric} className="card" style={{flex:'1 1 200px'}}>
        <h3 style={{marginTop:0}}>{v.metric}</h3><div style={{fontSize:'1.6rem'}}>{v.value}</div>
      </div>))}</div>
    </div>
    <div className="card"><h2>Notes</h2><p>Connect this tab to your backend later for real medical records.</p></div>
  </div>);
}
