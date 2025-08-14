import { useMemo, useState } from 'react';
import './deadlines.css';

export default function Deadlines() {
  const [tab, setTab] = useState('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', due: '', status: 'In Progress', owner: '', priority: 'Medium' });

  const [rows, setRows] = useState([
    { name: 'Sustainability Reporting', due: '2024-12-31', status: 'Not Started', owner: 'Team A', priority: 'Low' },
    { name: 'Carbon Offset Program',   due: '2024-11-15', status: 'In Progress', owner: 'Team B', priority: 'Medium' },
    { name: 'Emissions Reporting',     due: '2024-10-01', status: 'Completed',   owner: 'Team C', priority: 'High' },
    { name: 'Renewable Energy Standard', due: '2024-09-15', status: 'In Progress', owner: 'Team D', priority: 'High' },
    { name: 'Energy Efficiency Audit', due: '2024-08-15', status: 'In Progress', owner: 'Team E', priority: 'Medium' }
  ]);

  const overview = { total: 120, upcoming: 15, completed: 85 };
  const filtered = useMemo(() => rows, [rows]);

  function badgeStatus(s) {
    if (s === 'Completed') return 'badge ok';
    if (s === 'In Progress') return 'badge info';
    if (s === 'Not Started') return 'badge gray';
    return 'badge warn';
  }
  function badgePriority(p) {
    if (p === 'High') return 'chip high';
    if (p === 'Medium') return 'chip med';
    return 'chip low';
  }
  function submitNew(e) {
    e.preventDefault();
    if (!form.name || !form.due) return;
    setRows(prev => [{ ...form }, ...prev]);
    setForm({ name: '', due: '', status: 'In Progress', owner: '', priority: 'Medium' });
    setShowForm(false);
  }

  return (
    <div className="ac-page">
      <header className="topbar">
        <div className="brand">
          <div className="logo">▲</div>
          <div className="brand-name">AutoComp Deadliner</div>
        </div>
        <nav className="main-nav">
          <a className={`nav-link ${tab==='dashboard'?'active':''}`} onClick={()=>setTab('dashboard')}>Dashboard</a>
          <a className={`nav-link ${tab==='suggestions'?'active':''}`} onClick={()=>setTab('suggestions')}>Suggestions</a>
          <a className={`nav-link ${tab==='calendar'?'active':''}`} onClick={()=>setTab('calendar')}>Calendar</a>
        </nav>
        <div className="actions">
          <button className="btn ghost">Notifications</button>
          <button className="btn primary" onClick={()=>setShowForm(true)}>Add New</button>
        </div>
      </header>

      {tab === 'dashboard' && (
        <>
          <section className="overview-strip">
            <div className="card stat">
              <div className="stat-title">Total Obligations</div>
              <div className="stat-value xl">{overview.total}</div>
            </div>
            <div className="card stat">
              <div className="stat-title">Upcoming Deadlines</div>
              <div className="stat-value xl">{overview.upcoming}</div>
            </div>
            <div className="card stat">
              <div className="stat-title">Completed Obligations</div>
              <div className="stat-value xl">{overview.completed}</div>
            </div>
          </section>

          <section className="card table-edge">
            <div className="table-head">
              <div className="th-title">Upcoming Deadlines</div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Obligation</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r,i)=>(
                  <tr key={i}>
                    <td>{r.name}</td>
                    <td>{r.due}</td>
                    <td><span className={badgeStatus(r.status)}>{r.status}</span></td>
                    <td><span className={badgePriority(r.priority)}>{r.priority}</span></td>
                    <td><button className="link-btn">View</button></td>
                  </tr>
                ))}
                {filtered.length===0 && <tr><td className="empty" colSpan={5}>No results</td></tr>}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'suggestions' && <Suggestions />}

      {tab === 'calendar' && (
        <section className="card full-edge">
          <div className="table-head"><div className="th-title">Calendar</div></div>
          <CalendarWide />
          <div className="card sub full-edge-inner">
            <table className="table">
              <thead><tr><th>Obligation</th><th>Deadline</th><th>Status</th><th></th></tr></thead>
              <tbody>
                <tr><td>Emissions Reporting</td><td>2024-10-01</td><td><span className="badge info">In Progress</span></td><td><button className="link-btn">View</button></td></tr>
                <tr><td>Carbon Offset Program</td><td>2024-11-15</td><td><span className="badge warn">Not Started</span></td><td><button className="link-btn">View</button></td></tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {showForm && (
        <div className="modal">
          <div className="modal-card">
            <div className="modal-top">
              <div className="modal-title">Add obligation</div>
              <button className="modal-x" onClick={()=>setShowForm(false)}>×</button>
            </div>
            <form className="form" onSubmit={submitNew}>
              <label><span>Obligation</span><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></label>
              <label><span>Deadline</span><input type="date" value={form.due} onChange={e=>setForm({...form,due:e.target.value})} /></label>
              <div className="grid2">
                <label><span>Status</span>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option>Not Started</option><option>In Progress</option><option>Completed</option>
                  </select>
                </label>
                <label><span>Priority</span>
                  <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </label>
              </div>
              <label><span>Owner</span><input value={form.owner} onChange={e=>setForm({...form,owner:e.target.value})} /></label>
              <div className="modal-actions">
                <button type="button" className="btn ghost" onClick={()=>setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn primary">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Suggestions() {
  const [editable, setEditable] = useState(false);
  const [doc, setDoc] = useState({
    title: 'Energy Efficiency Audit – Q4',
    due: '2024-12-15',
    desc: 'Review and edit the application extracted from the document for accuracy before saving.',
    party: 'Compliance Team',
    status: 'In Progress'
  });
  return (
    <section className="suggestions-layout">
      <div className="doc-preview">
        <div className="doc-card">
          <div className="doc-thumb"></div>
          <div className="doc-meta">
            <div className="doc-name">Document Preview</div>
            <button className="btn ghost">Read Document</button>
          </div>
        </div>
      </div>
      <div className="doc-form card">
        <div className="table-head"><div className="th-title">Extracted Application</div></div>
        <div className="helper">Review and edit the application extracted from the document for accuracy before saving.</div>
        <form className="form pad">
          <label><span>Obligation Title</span>
            <input value={doc.title} disabled={!editable} onChange={e=>setDoc({...doc,title:e.target.value})} />
          </label>
          <label><span>Due Date</span>
            <input type="date" value={doc.due} disabled={!editable} onChange={e=>setDoc({...doc,due:e.target.value})} />
          </label>
          <label><span>Description</span>
            <textarea rows={5} value={doc.desc} disabled={!editable} onChange={e=>setDoc({...doc,desc:e.target.value})}></textarea>
          </label>
          <div className="grid2">
            <label><span>Responsible Party</span>
              <input value={doc.party} disabled={!editable} onChange={e=>setDoc({...doc,party:e.target.value})} />
            </label>
            <label><span>Status</span>
              <select value={doc.status} disabled={!editable} onChange={e=>setDoc({...doc,status:e.target.value})}>
                <option>Not Started</option><option>In Progress</option><option>Completed</option>
              </select>
            </label>
          </div>
          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={()=>setEditable(v=>!v)}>{editable?'Cancel':'Change'}</button>
            <button type="button" className="btn primary" disabled={!editable} onClick={()=>setEditable(false)}>Save Changes</button>
          </div>
        </form>
      </div>
    </section>
  );
}

function CalendarWide() {
  const today = new Date();
  const [y, setY] = useState(today.getFullYear());
  const [m, setM] = useState(today.getMonth());
  const first = new Date(y, m, 1);
  const start = new Date(first);
  start.setDate(first.getDay() === 0 ? -5 : 1 - ((first.getDay()+6)%7));
  const days = [];
  for (let i=0;i<42;i++){ const d = new Date(start); d.setDate(start.getDate()+i); days.push({ d, dim: d.getMonth()!==m }); }
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return (
    <div className="cal-wide">
      <div className="cal-head">
        <button className="btn ghost" onClick={()=>{ const nm=m-1; setM((nm+12)%12); if(nm<0) setY(y-1); }}>‹</button>
        <div className="cal-title">{months[m]} {y}</div>
        <button className="btn ghost" onClick={()=>{ const nm=m+1; setM(nm%12); if(nm>11) setY(y+1); }}>›</button>
      </div>
      <div className="cal-grid-wide">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(k=>(<div key={k} className="cal-k">{k}</div>))}
        {days.map((x,i)=>(
          <div key={i} className={`cal-cell-wide ${x.dim?'dim':''}`}>
            <span>{x.d.getDate()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}