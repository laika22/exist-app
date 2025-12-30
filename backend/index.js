// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const Database = require('better-sqlite3');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// sqlite
const dbPath = path.join(__dirname, 'db.sqlite3');
const db = new Database(dbPath);
db.prepare(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    userType TEXT,
    structurePublicPrivate TEXT,
    structureSubtype TEXT,
    ageType TEXT,
    needs TEXT,
    otherText TEXT,
    email TEXT
  )
`).run();

// POST /api/submit
app.post('/api/submit', (req, res) => {
  try {
    const payload = req.body;
    if (!payload.userType) return res.status(400).json({error: 'userType required'});

    const stmt = db.prepare(`INSERT INTO submissions 
      (userType, structurePublicPrivate, structureSubtype, ageType, needs, otherText, email)
      VALUES (@userType, @structurePublicPrivate, @structureSubtype, @ageType, @needs, @otherText, @email)`);

    const info = stmt.run({
      userType: payload.userType || null,
      structurePublicPrivate: payload.structurePublicPrivate || null,
      structureSubtype: payload.structureSubtype || null,
      ageType: payload.ageType || null,
      needs: Array.isArray(payload.needs) ? payload.needs.join(';') : (payload.needs || ''),
      otherText: payload.otherText || '',
      email: payload.email || ''
    });

    // Optional: send notification email
    if (process.env.SMTP_HOST && process.env.NOTIFY_EMAIL) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const html = `<p>Nouvelle soumission EXIST (id: ${info.lastInsertRowid})</p>
        <pre>${JSON.stringify(payload, null, 2)}</pre>`;

      transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.NOTIFY_EMAIL,
        subject: `EXIST - nouvelle demande #${info.lastInsertRowid}`,
        html
      }).catch(err => console.error('mail error', err));
    }

    res.status(201).json({ ok: true, id: info.lastInsertRowid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server_error', details: err.message });
  }
});

// Admin: list submissions
app.get('/api/submissions', (req, res) => {
  const rows = db.prepare(`SELECT * FROM submissions ORDER BY id DESC`).all();
  res.json(rows);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
