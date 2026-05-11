const express = require('express');
const router = express.Router();
const pool = require('../db');

// Получить весь контент
router.get('/content', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                c.id,
                c.title,
                c.description,
                u.full_name AS author_name
            FROM content c
            LEFT JOIN users u ON c.external_user_id = u.id
            ORDER BY c.id
        `);
        
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка получения контента' });
    }
});

// Получить расписание публикаций
router.get('/schedule', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                s.id,
                c.title AS content_title,
                c.description,
                u.full_name AS author_name,
                s.publish_time,
                s.platform
            FROM schedule_content_author sca
            JOIN schedules s ON s.id = sca.schedule_id
            JOIN content c ON c.id = sca.content_id
            LEFT JOIN users u ON sca.author_user_id = u.id
            ORDER BY s.publish_time
        `);
        
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка получения расписания' });
    }
});

module.exports = router;