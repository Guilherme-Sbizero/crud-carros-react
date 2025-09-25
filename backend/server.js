// backend/server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Conectar ao SQLite
const db = new sqlite3.Database('./carros.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err);
  } else {
    console.log('Conectado ao SQLite');
  }
});

// Criar tabela
db.run(`
  CREATE TABLE IF NOT EXISTS carros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    modelo TEXT NOT NULL,
    marca TEXT NOT NULL,
    ano INTEGER NOT NULL,
    preco REAL NOT NULL,
    cambio TEXT NOT NULL
  )
`);

// Rotas CRUD
app.get('/api/carros', (req, res) => {
  db.all('SELECT * FROM carros ORDER BY modelo', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/carros', (req, res) => {
  const { modelo, marca, ano, preco, cambio } = req.body;
  db.run(
    'INSERT INTO carros (modelo, marca, ano, preco, cambio) VALUES (?, ?, ?, ?, ?)',
    [modelo, marca, ano, preco, cambio],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, modelo, marca, ano, preco, cambio });
    }
  );
});

app.put('/api/carros/:id', (req, res) => {
  const { modelo, marca, ano, preco, cambio } = req.body;
  db.run(
    'UPDATE carros SET modelo = ?, marca = ?, ano = ?, preco = ?, cambio = ? WHERE id = ?',
    [modelo, marca, ano, preco, cambio, req.params.id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Carro atualizado' });
    }
  );
});

app.delete('/api/carros/:id', (req, res) => {
  db.run('DELETE FROM carros WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Carro deletado' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});