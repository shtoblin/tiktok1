const express = require('express');
const router = express.Router();
const pool = require('../db'); // Убедитесь, что путь к db.js правильный

// Регистрация
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, login, password, role } = req.body;

        const result = await pool.query(
            'SELECT register_user($1, $2, $3, $4, $5) AS message',
            [full_name, email, login, password, role]
        );

        res.json({ message: result.rows[0].message });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка регистрации' });
    }
});

// Авторизация
router.post('/login', async (req, res) => {
    try {
        const { login, password } = req.body;

        const result = await pool.query(
            'SELECT * FROM authorize_user($1, $2)',
            [login, password]
        );

        const user = result.rows[0];

        if (!user || !user.user_id) {
            return res.status(401).json({
                message: 'Неверный логин или пароль'
            });
        }

        res.json({
            message: user.auth_status,
            user: {
                id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка авторизации' });
    }
});

module.exports = router;