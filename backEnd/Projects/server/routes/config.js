const express = require('express');
const router = express.Router();
const { getDb } = require('../db');
const multer = require('multer');
 

// Configure multer for image uploads
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
    api_secret: process.env.CLOUDINARY_API_SECRET,
      api_key:process.env.CLOUDINARY_API_KEY,
})

cloudinary.api
  .ping()
  .then(() => console.log("Cloudinary configured successfully"))
  .catch((err) => console.error("Error configuring Cloudinary:", err));

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        // folder: 'yogoblast',
        allowed_formats: ['jpg', 'png', 'jpeg'],
        transformation: [{ width: 500, height: 500, crop: 'limit' }],
    },
    });
   

const upload = multer({ storage: storage })

router.get('/', async (req, res) => {
    try {
        const db = await getDb();
        const rows = await db.all('SELECT * FROM config');

        const config = {};
        rows.forEach(row => {
            config[row.key] = JSON.parse(row.value);
        });

        res.json(config);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/:key', async (req, res) => {
    try {
        const db = await getDb();
        const row = await db.get('SELECT * FROM config WHERE key = ?', [req.params.key]);

        if (row) {
            res.json(JSON.parse(row.value));
        } else {
            res.status(404).json({ error: "Config key not found" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update or add config item
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const db = await getDb();
        const { key, value } = req.body;

        if (req.file) {
            const imgUrl = `http://localhost:5000/uploads/${req.file.filename}`;
            return res.json({ url: imgUrl });
        }

        await db.run(
            'INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
            [key, value]
        );

        res.json({ message: "Config updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
