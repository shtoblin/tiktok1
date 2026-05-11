const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.static(path.join(__dirname, '..', 'public')));

const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api', contentRoutes);

app.get('/', (req, res) => {
    res.send('MTP API работает');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});