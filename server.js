const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',              
    host: 'localhost',
    database: 'user_auth_db',      
    password: 'root', 
    port: 5432,                    
});

pool.connect()
    .then(() => console.log('PostgreSQL Database Connected Successfully!'))
    .catch(err => console.error('Database connection error:', err));


app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3)';
        await pool.query(query, [username, email, hashedPassword]);

        res.status(201).json({ message: 'Registration Successful!' });
    } catch (error) {
        if (error.code === '23505') { 
            return res.status(400).json({ message: 'Username or Email already exists!' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const query = 'SELECT * FROM users WHERE username = $1';
        const result = await pool.query(query, [username]);

        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'User not found! Please register first.'});
        }

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Wrong Password! Please try again.'});
        }

        res.status(200).json({ message: 'Login Successful!', username: user.username });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

app.listen(5000, () => console.log('Backend Server running on port 5000'));