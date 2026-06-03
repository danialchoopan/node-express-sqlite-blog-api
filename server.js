const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.static('public'));

//db setupss
const DB_PATH = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('error the database is not connecting ', err.message);
  } else {
    console.log('database is working ');
  }
});


//db
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
    )
  `);
});



//routes
app.get('/api/users', (req, res) => {
    db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});


app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'required!' });
    }
    const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
    stmt.run([name, email], function (err) {
    if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'this email is registed before' });
        }
        return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID, name, email });
    });
    stmt.finalize();
});


app.get('/api/posts', (req, res) => {
  const query = `
    SELECT posts.*, users.name as authorName
    FROM posts
    JOIN users ON posts.userId = users.id
    ORDER BY posts.createdAt DESC
  `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

 
app.get('/api/users/:userId/posts', (req, res) => {
  const { userId } = req.params;
  db.get('SELECT 1 FROM users WHERE id = ?', [userId], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'user not found' });
    }
    db.all('SELECT * FROM posts WHERE userId = ?', [userId], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });
});


app.post('/api/users/:userId/posts', (req, res) => {
  const { userId } = req.params;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'required! ' });
  }

  
  db.get('SELECT 1 FROM users WHERE id = ?', [userId], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'user not found' });
    }

    const stmt = db.prepare('INSERT INTO posts (userId, title, content) VALUES (?, ?, ?)');
    stmt.run([userId, title, content], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        id: this.lastID,
        userId,
        title,
        content,
        createdAt: new Date().toISOString()
      });
    });
    stmt.finalize();
  });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});