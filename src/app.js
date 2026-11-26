
const express = require('express');
const cors = require('cors');

const app = express();

const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

app.use(cors({
    origin: 'http://127.0.0.1:5500',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use(authRoutes);

app.get('/', (req, res) => {
    res.json({ msg: "Backend rodando" });
});

app.get('/api/perfil', authMiddleware, (req, res) => {
    res.json({ msg: "Você está logado" });
});

module.exports = app;
