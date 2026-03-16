import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

const TYPE_COLORS = {
  character: { bg: "#EEEDFE", color: "#3C3489" },
  theory:    { bg: "#FAEEDA", color: "#633806" },
  location:  { bg: "#E1F5EE", color: "#085041" },
  lore:      { bg: "#FAECE7", color: "#712B13" },
};

function Badge({ type }) {
  const cfg = TYPE_COLORS[type] || TYPE_COLORS.lore;
  return (
    <span style={{ ...cfg, padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500, textTransform: "capitalize" }}>
      {type}
    </span>
  );
}

function EntryCard({ entry, onVote }) {
  return (
    <div style={{ background: "#fff", border: "0.5px solid #e5e5e5", borderRadius: 12, padding: "16px 18px", marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div>
          <Badge type={entry.type} />
          <h3 style={{ margin: "6px 0 4px", fontSize: 15, fontWeight: 500 }}>{entry.title}</h3>
          <p style={{ fontSize: 12, color: "#888", margin: 0 }}>by {entry.author}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 40 }}>
          <button onClick={() => onVote(entry.id, 'up')} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#3B6D11" }}>▲</button>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{entry.votes}</span>
          <button onClick={() => onVote(entry.id, 'down')} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#A32D2D" }}>▼</button>
        </div>
      </div>
      <p style={{ fontSize: 13, color: "#444", lineHeight: 1.7, margin: 0 }}>{entry.content}</p>
    </div>
  );
}

function NewEntryForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({ game: "Hollow Knight", type: "theory", title: "", content: "", author: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ background: "#fff", border: "0.5px solid #ddd", borderRadius: 12, padding: 20, marginBottom: 20 }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>Add new entry</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Game</label>
          <input value={form.game} onChange={e => set("game", e.target.value)}
            style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Type</label>
          <select value={form.type} onChange={e => set("type", e.target.value)}
            style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13 }}>
            {["character", "theory", "location", "lore"].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Title</label>
        <input value={form.title} onChange={e => set("title", e.target.value)} placeholder="Entry title"
          style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
      </div>
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Content</label>
        <textarea value={form.content} onChange={e => set("content", e.target.value)} rows={4} placeholder="Write your lore entry or theory..."
          style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13, boxSizing: "border-box", resize: "vertical" }} />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Your name</label>
        <input value={form.author} onChange={e => set("author", e.target.value)} placeholder="Anonymous"
          style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => onSubmit(form)}
          style={{ flex: 1, padding: "10px 0", background: "#185FA5", color: "#fff", border: "none", borderRadius: 8, fontWeight: 500, cursor: "pointer", fontSize: 13 }}>
          Post Entry
        </button>
        <button onClick={onClose}
          style={{ padding: "10px 16px", background: "none", border: "0.5px solid #ddd", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [entries, setEntries] = useState([]);
  const [games, setGames] = useState([]);
  const [filterGame, setFilterGame] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const loadEntries = () => {
    const params = new URLSearchParams();
    if (filterGame !== "all") params.append("game", filterGame);
    if (filterType !== "all") params.append("type", filterType);
    fetch(`${API}/entries?${params}`)
      .then(r => r.json())
      .then(d => setEntries(Array.isArray(d) ? d : []))
      .catch(() => {});
  };

  useEffect(() => {
    fetch(`${API}/games`).then(r => r.json()).then(d => setGames(Array.isArray(d) ? d : [])).catch(() => {});
  }, []);

  useEffect(() => { loadEntries(); }, [filterGame, filterType]);

  const handleVote = async (id, direction) => {
    await fetch(`${API}/entries/${id}/vote`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ direction }),
    });
    loadEntries();
  };

  const handleSubmit = async (form) => {
    await fetch(`${API}/entries`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setShowForm(false);
    loadEntries();
  };

  const selectStyle = { padding: "7px 12px", borderRadius: 8, border: "0.5px solid #ddd", fontSize: 13, background: "#fff" };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px", fontFamily: "sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: "0 0 4px" }}>🎮 Indie Game Lore Wiki</h1>
        <p style={{ fontSize: 13, color: "#888", margin: 0 }}>Community theories, character lore, and hidden stories</p>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        <select style={selectStyle} value={filterGame} onChange={e => setFilterGame(e.target.value)}>
          <option value="all">All games</option>
          {games.map(g => <option key={g}>{g}</option>)}
        </select>
        <select style={selectStyle} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All types</option>
          {["character", "theory", "location", "lore"].map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button onClick={() => setShowForm(!showForm)}
          style={{ marginLeft: "auto", padding: "8px 16px", background: "#185FA5", color: "#fff", border: "none", borderRadius: 8, fontWeight: 500, cursor: "pointer", fontSize: 13 }}>
          + Add Entry
        </button>
      </div>

      {showForm && <NewEntryForm onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}

      {entries.length === 0 && <p style={{ color: "#aaa", fontSize: 13 }}>No entries yet. Add the first one!</p>}
      {entries.map(e => <EntryCard key={e.id} entry={e} onVote={handleVote} />)}
    </div>
  );
}
