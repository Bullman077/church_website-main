const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

// Open database connection
async function getDb() {
    return open({
        filename: path.join(__dirname, 'csa_shop.db'),
        driver: sqlite3.Database
    });
}

// Initialize database schema
async function initDb() {
    const db = await getDb();
    await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL,
      desc TEXT,
      img TEXT,
      category TEXT NOT NULL,
      subcategory TEXT,
      features TEXT, -- JSON array
      sizes TEXT -- JSON array
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      items TEXT NOT NULL, -- JSON array
      total REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL -- JSON format
    );
  `);
    console.log("Database initialized");
    return db;
}

module.exports = { getDb, initDb };
