const express = require('express');
const router = express.Router();
const { getDb } = require('../db');
const multer = require('multer');
const path = require('path');

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../uploads/'))
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname))
    }
})

const upload = multer({ storage: storage })

// GET all products
router.get("/", async (req, res) => {
    try {
        const db = await getDb();
        const rows = await db.all("SELECT * FROM products", []);

        // Parse JSON strings back to arrays
        const products = rows.map(p => ({
            ...p,
            features: p.features ? JSON.parse(p.features) : null,
            sizes: p.sizes ? JSON.parse(p.sizes) : null
        }));

        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin Route: Create a new product
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const db = await getDb();
        const { name, price, desc, category, subcategory, features, sizes } = req.body;

        let imgUrl = null;
        if (req.file) {
            // Store the path to serve it statically later
            imgUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const result = await db.run(
            'INSERT INTO products (name, price, desc, img, category, subcategory, features, sizes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, price || null, desc, imgUrl, category, subcategory || null, features || null, sizes || null]
        );

        res.status(201).json({ id: result.lastID, message: "Product created successfully", img: imgUrl });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin Route: Update a product
router.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const db = await getDb();
        const id = req.params.id;
        const { name, price, desc, category, subcategory, features, sizes } = req.body;

        // Check if product exists
        const existingProduct = await db.get('SELECT * FROM products WHERE id = ?', [id]);
        if (!existingProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

        let imgUrl = existingProduct.img;
        if (req.file) {
            imgUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        await db.run(
            `UPDATE products 
             SET name = ?, price = ?, desc = ?, img = ?, category = ?, subcategory = ?, features = ?, sizes = ?
             WHERE id = ?`,
            [name, price || null, desc, imgUrl, category, subcategory || null, features || null, sizes || null, id]
        );

        res.json({ message: "Product updated successfully", img: imgUrl });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin Route: Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const db = await getDb();
        const id = req.params.id;

        const existingProduct = await db.get('SELECT * FROM products WHERE id = ?', [id]);
        if (!existingProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

        await db.run('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;