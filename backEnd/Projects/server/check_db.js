const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function checkDb() {
    const db = await open({
        filename: path.join(__dirname, 'csa_shop.db'),
        driver: sqlite3.Database
    });

    console.log("--- Config Table ---");
    const configs = await db.all('SELECT * FROM config');
    configs.forEach(c => {
        console.log(`Key: ${c.key}`);
        console.log(`Value: ${c.value.substring(0, 100)}...`);
    });

    console.log("\n--- Products Count ---");
    const productsCount = await db.get('SELECT COUNT(*) as count FROM products');
    console.log(`Total Products: ${productsCount.count}`);

    await db.close();
}

checkDb().catch(console.error);
