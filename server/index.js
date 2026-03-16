const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'game_wiki'
});
db.connect(err => {
  if (err) console.error('DB error:', err);
  else console.log('DB connected');
});

// Get all entries (optionally filter by game or type)
app.get('/api/entries', (req, res) => {
  const { game, type } = req.query;
  let sql = 'SELECT * FROM entries WHERE 1=1';
  const params = [];
  if (game) { sql += ' AND game = ?'; params.push(game); }
  if (type) { sql += ' AND type = ?'; params.push(type); }
  sql += ' ORDER BY votes DESC';
  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get single entry
app.get('/api/entries/:id', (req, res) => {
  db.query('SELECT * FROM entries WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length) return res.status(404).json({ error: 'Not found' });
    res.json(results[0]);
  });
});

// Create new entry
app.post('/api/entries', (req, res) => {
  const { game, type, title, content, author } = req.body;
  if (!game || !type || !title || !content) return res.status(400).json({ error: 'Missing fields' });
  const sql = 'INSERT INTO entries (game, type, title, content, author, votes) VALUES (?,?,?,?,?,0)';
  db.query(sql, [game, type, title, content, author || 'Anonymous'], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Entry created', id: result.insertId });
  });
});

// Vote on an entry
app.post('/api/entries/:id/vote', (req, res) => {
  const { direction } = req.body; // 'up' or 'down'
  const change = direction === 'up' ? 1 : -1;
  db.query('UPDATE entries SET votes = votes + ? WHERE id = ?', [change, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Vote recorded' });
  });
});

// Get all unique games
app.get('/api/games', (req, res) => {
  db.query('SELECT DISTINCT game FROM entries ORDER BY game', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results.map(r => r.game));
  });
});

app.listen(5000, () => console.log('Wiki server on http://localhost:5000'));
