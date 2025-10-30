// server.js
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON body

// Configure DB connection - change these to match your MySQL setup
const DB_CONFIG = {
  host: 'localhost',
  user: 'root',
  password: 'Yash@6631',
  database: 'Student_details',
  // port: 3306 // if non-default
};

app.post('/submit-student', async (req, res) => {
  const {
    firstname,
    lastname,
    address,
    degree,
    passout,
    contact_number,
    email,
    city
  } = req.body;

  // Basic server-side validation (you can expand)
  if (!firstname || !lastname || !email) {
    return res.status(400).json({ success: false, message: 'firstname, lastname and email are required' });
  }

  try {
    const conn = await mysql.createConnection(DB_CONFIG);

    const sql = `INSERT INTO students
      (firstname, lastname, address, degree, passout, contact_number, email, city)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const [result] = await conn.execute(sql, [
      firstname, lastname, address || null, degree || null, passout || null, contact_number || null, email, city || null
    ]);

    await conn.end();

    return res.json({ success: true, insertedId: result.insertId });
  } catch (err) {
    console.error('DB error:', err);
    return res.status(500).json({ success: false, message: 'Database error' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
