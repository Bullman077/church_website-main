const express = require('express');
const router = express.Router();
const { getDb } = require('../db');

router.post('/', async (req, res) => {
    try {
        const db = await getDb();
        const { customer_name, customer_phone, items, total } = req.body;

        if (!customer_name || !customer_phone || !items || total === undefined) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const result = await db.run(
            'INSERT INTO orders (customer_name, customer_phone, items, total) VALUES (?, ?, ?, ?)',
            [customer_name, customer_phone, JSON.stringify(items), total]
        );

        res.status(201).json({ id: result.lastID, message: "Order created successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const db = await getDb();
        const orders = await db.all('SELECT * FROM orders ORDER BY created_at DESC');

        orders.forEach(o => {
            if (o.items) o.items = JSON.parse(o.items);
        });

        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.put('/:id/status', async (req, res) => {
    try {
        const db = await getDb();
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: "Missing status field" });
        }

        const validStatuses = ['pending', 'shipped', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: "Invalid status value" });
        }

        const result = await db.run(
            'UPDATE orders SET status = ? WHERE id = ?',
            [status, req.params.id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.json({ message: "Order status updated successfully", status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
