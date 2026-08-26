const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files from project root
app.use(express.static(__dirname));

// MySQL Database Config
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'the_patola_art';
let dbType = 'MySQL'; // 'MySQL' or 'SQLite'
let mysqlPool = null;
let sqliteDb = null;

// Auto-reconnect to MySQL if disconnected
async function tryReconnectMysql() {
  if (mysqlPool) return true;
  try {
    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD
    });
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await conn.end();

    mysqlPool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    dbType = 'MySQL';
    console.log(`[Database] Successfully connected to phpMyAdmin (MySQL) DB: "${DB_NAME}"`);
    if (typeof syncSqliteToMysql === 'function') {
      await syncSqliteToMysql();
    }
    return true;
  } catch (e) {
    return false;
  }
}

// Unified database query wrapper function with auto-reconnect and dual-write
async function dbQuery(sql, params = []) {
  if (!mysqlPool) {
    await tryReconnectMysql();
  }

  const trimmed = sql.trim().toUpperCase();
  const isSelect = trimmed.startsWith('SELECT');

  if (dbType === 'MySQL' && mysqlPool) {
    try {
      const [rows] = await mysqlPool.execute(sql, params);

      // Dual-write to SQLite backup for non-SELECT queries
      if (!isSelect && sqliteDb) {
        try {
          const stmt = sqliteDb.prepare(sql);
          stmt.run(...params);
        } catch (sqErr) {}
      }

      return rows;
    } catch (err) {
      console.error(`[MySQL Query Warning] ${err.message}. Running on SQLite fallback...`);
      dbType = 'SQLite';
    }
  }

  // SQLite execution fallback
  if (sqliteDb) {
    const stmt = sqliteDb.prepare(sql);
    if (isSelect) {
      return stmt.all(...params);
    } else {
      const result = stmt.run(...params);
      return { insertId: result.lastInsertRowid, affectedRows: result.changes };
    }
  }

  throw new Error('No active database connection.');
}

// Initial products seed array
const initialProducts = [
  [
    'patola-01',
    'Terracotta Orange & Wine Floral Patan Double Ikat Patola Saree',
    'Double Ikat',
    36500,
    45000,
    4.9,
    142,
    'images/patola_1.png',
    'Best Seller',
    '19% OFF',
    '100% Pure Mulberry Silk',
    'Traditional Double Ikat (Patan Heritage)',
    '5.5 Meters Saree + 0.8 Meter Running Blouse Piece',
    '5 Months Handweaving',
    'Malod, Surendranagar / Patan, Gujarat',
    'Dry Clean Only',
    'Stunning terracotta orange Patan Double Ikat Patola saree modeled in traditional heritage architectural setting, embellished with intricate geometric floral grid borders and wine red pallu.'
  ],
  [
    'patola-02',
    'Emerald Green & Gold Zari Elephant Gajraj Rajkot Silk Patola',
    'Single Ikat',
    28500,
    35000,
    4.8,
    98,
    'images/patola_2.png',
    'Trending',
    '18% OFF',
    'Pure Rajkot Silk & Gold Zari',
    'Single Ikat Geometric Weave',
    '5.5 Meters + Blouse',
    '2.5 Months Handweaving',
    'Malod, Surendranagar, Gujarat',
    'Dry Clean Only',
    'Royal emerald green silk Patola saree featuring traditional Gajraj (Elephant) motifs, contrast crimson border, and gold zari highlights.'
  ],
  [
    'patola-03',
    'Royal Blue & Crimson Red Heritage Double Ikat Silk Saree',
    'Double Ikat',
    49500,
    60000,
    4.9,
    86,
    'images/patola_3.png',
    'Exclusive Royal',
    '17% OFF',
    'Pure Mulberry Silk with Pearl Motifs',
    'Authentic Double Ikat (Warp & Weft Dyed)',
    '6.3 Meters (With Blouse)',
    '6 Months Master Weaver Craft',
    'Malod, Surendranagar, Gujarat',
    'Dry Clean Only',
    'Breathtaking royal blue double ikat Patola saree modeled in rich heritage decor, with traditional parrot-elephant lattice weaves and classic Gujarati pink fringe border.'
  ],
  [
    'patola-04',
    'Deep Indigo & Maroon Swan Motif Handloom Patola Saree',
    'Double Ikat',
    42000,
    51000,
    5.0,
    115,
    'images/patola_4.png',
    'Artisan Choice',
    '17% OFF',
    '100% Certified Mulberry Silk',
    'Precision Double Ikat Weave',
    '5.5 Meters + 0.8 Meter Blouse',
    '4 Months Handloom',
    'Malod, Surendranagar, Gujarat',
    'Dry Clean Only',
    'Heritage deep indigo blue Patola saree woven with Hamsa (Swan) & Gajraj motifs, contrast red gold zari border, and pure mulberry silk texture.'
  ],
  [
    'patola-05',
    'Crimson Red & Gold Zari Royal Bridal Pure Silk Patola Saree',
    'Silk Sarees',
    45000,
    54000,
    4.7,
    73,
    'images/patola_5.png',
    'Bridal Choice',
    '16% OFF',
    'Pure Silk Handloom & Gold Brocade',
    'Rajkot Double Ikat',
    '5.5 Meters + Blouse',
    '5 Months Handloom',
    'Surendranagar Craft Village, Gujarat',
    'Dry Clean Only',
    'Opulent crimson red silk Patola saree modeled in heritage court, with gold zari pallu, elephant weave borders, and traditional Gujarati wedding heritage design.'
  ],
  [
    'patola-06',
    'Off-White & Maroon Silk Patola Saree with Zari Border',
    'Single Ikat',
    32500,
    40000,
    4.9,
    104,
    'images/patola_6.png',
    'New Arrival',
    '18% OFF',
    '100% Pure Mulberry Silk',
    'Rajkot Single Ikat Weave',
    '5.5 Meters Saree + Running Blouse',
    '3.5 Months Handloom',
    'Dhar Street, Malod, Surendranagar',
    'Dry Clean Only',
    'Elegant off-white and deep maroon silk Patola saree modeled in traditional courtyard, adorned with intricate geometric border weaving and gold zari accents.'
  ],
  [
    'patola-07',
    'Royal Blue & Crimson Red Temple Courtyard Heritage Patola',
    'Double Ikat',
    46000,
    56000,
    4.8,
    82,
    'images/patola_7.png',
    'Masterpiece',
    '17% OFF',
    'Pure Mulberry Silk',
    'Patan Heritage Double Ikat',
    '6.0 Meters (With Blouse)',
    '5 Months Master Weaver Craft',
    'Malod, Surendranagar, Gujarat',
    'Dry Clean Only',
    'Breathtaking royal blue double ikat Patola saree featuring traditional elephant pallu grid, vibrant crimson borders, modeled in historic temple backdrop.'
  ],
  [
    'patola-08',
    'Bridal Crimson Red & Pure Gold Zari Pallu Patola Saree',
    'Silk Sarees',
    52000,
    62000,
    5.0,
    130,
    'images/patola_8.png',
    'Royal Bridal',
    '16% OFF',
    '100% Pure Mulberry Silk & Gold Zari',
    'Traditional Double Ikat Weave',
    '6.3 Meters (With Heavy Blouse Piece)',
    '6 Months Master Handloom',
    'Dhar Street, Malod, Surendranagar',
    'Dry Clean Only',
    'Breathtaking bridal crimson red Patola saree with pure gold zari pallu, traditional parrot and elephant weave grids, designed for weddings.'
  ],
  [
    'patola-09',
    'Radiant Emerald Green & Gold Border Double Ikat Silk Patola',
    'Double Ikat',
    38500,
    46000,
    4.8,
    64,
    'images/patola_9.png',
    'Heritage Weave',
    '16% OFF',
    'Pure Silk Handloom',
    'Double Ikat Geometric Weave',
    '5.5 Meters + Blouse',
    '4 Months Handloom',
    'Surendranagar Artisan Hub, Gujarat',
    'Dry Clean Only',
    'Radiant emerald green and crimson red double ikat Patola saree with traditional geometric flowers and shimmering gold thread borders.'
  ],
  [
    'patola-11',
    'Royal Purple & Crimson Peacock Gajraj Double Ikat Patola',
    'Double Ikat',
    48500,
    58000,
    4.9,
    92,
    'images/patola_11.png',
    'Artisan Special',
    '16% OFF',
    '100% Certified Mulberry Silk',
    'Master Double Ikat (Patan Style)',
    '6.0 Meters (With Blouse)',
    '5.5 Months Handweaving',
    'Malod, Surendranagar, Gujarat',
    'Dry Clean Only',
    'Opulent royal purple and crimson red double ikat Patola saree featuring traditional Mor (Peacock) and Gajraj (Elephant) lattice grid with gold zari.'
  ],
  [
    'patola-12',
    'Deep Teal Blue & Crimson Floral Lattice Single Ikat Silk Saree',
    'Single Ikat',
    29800,
    36000,
    4.8,
    75,
    'images/patola_12.png',
    'New Launch',
    '17% OFF',
    'Pure Rajkot Mulberry Silk',
    'Precision Single Ikat Weave',
    '5.5 Meters Saree + Blouse',
    '3 Months Handloom',
    'Dhar Street, Malod, Surendranagar',
    'Dry Clean Only',
    'Vibrant deep teal blue silk Patola saree with classic floral trellis grid pattern, contrast crimson borders, and shimmering gold thread weaving.'
  ]
];

// Initial reviews seed array
const initialReviews = [
  ['patola-01', 'Priya Patel', 5, 'Stunning pure mulberry silk Patola. The colors are extremely vibrant and the weaving is so clean. I received many compliments at my family function!'],
  ['patola-01', 'Meera Shah', 5, 'Exquisite craftsmanship! The geometric accuracy of this double ikat design is phenomenal. Woven with true skill and tradition.'],
  ['patola-02', 'Sneha Nair', 5, 'Traditional parrot (popat) and elephant (hathi) designs look absolutely heritage and classic. Best direct artisan purchase.'],
  ['patola-03', 'Ananya Sharma', 5, 'Worth every rupee! Beautiful silk texture, rich royal pink color, and flawless zari border.'],
  ['patola-04', 'Kavita Joshi', 5, 'Pure authentic Patola from NAYAN PATOLA ART. The delivery was fast and the quality is outstanding!'],
  ['patola-06', 'Dhara Vora', 5, 'The wine red color looks even better in real life. Pure silk quality is guaranteed.'],
  ['patola-08', 'Radhika Trivedi', 5, 'Purchased for my wedding ceremony. The gold zari pallu is stunning! Thank you NAYAN PATOLA ART.']
];

// Sync SQLite offline data into MySQL phpMyAdmin DB
async function syncSqliteToMysql() {
  const dbPath = path.join(__dirname, 'nayan_patola_art.db');
  if (!fs.existsSync(dbPath)) return;
  try {
    const sqDb = new DatabaseSync(dbPath);
    console.log('[Database Sync] Checking for offline SQLite records to sync into phpMyAdmin MySQL...');

    // 1. Sync Users
    const sqUsers = sqDb.prepare('SELECT name, phone FROM users').all();
    for (const u of sqUsers) {
      await mysqlPool.execute('INSERT IGNORE INTO users (name, phone) VALUES (?, ?)', [u.name, u.phone]);
    }

    // 2. Sync Orders
    const sqOrders = sqDb.prepare('SELECT * FROM orders').all();
    for (const o of sqOrders) {
      const email = o.user_email || '';
      await mysqlPool.execute(
        `INSERT IGNORE INTO orders (order_id, user_name, user_phone, user_email, items, total_price, payment_method, address, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [o.order_id, o.user_name, o.user_phone, email, o.items, o.total_price, o.payment_method, o.address, o.status || 'Completed', o.created_at]
      );
    }

    // 3. Sync Reviews
    const sqReviews = sqDb.prepare('SELECT * FROM reviews').all();
    for (const r of sqReviews) {
      const [existing] = await mysqlPool.execute(
        'SELECT id FROM reviews WHERE product_id = ? AND user_name = ? AND comment = ?',
        [r.product_id, r.user_name, r.comment]
      );
      if (existing.length === 0) {
        await mysqlPool.execute(
          'INSERT INTO reviews (product_id, user_name, rating, comment, created_at) VALUES (?, ?, ?, ?, ?)',
          [r.product_id, r.user_name, r.rating, r.comment, r.created_at]
        );
      }
    }

    // 4. Sync Products (Wipe removed products first)
    await mysqlPool.execute("DELETE FROM products WHERE id NOT IN ('patola-01', 'patola-02', 'patola-03', 'patola-04', 'patola-05', 'patola-06', 'patola-07')");
    const sqProducts = sqDb.prepare('SELECT * FROM products').all();
    for (const p of sqProducts) {
      await mysqlPool.execute(
        `INSERT INTO products (id, name, category, price, original_price, rating, reviews_count, image, tag, discount, fabric, weave, length, craft_time, origin, care, description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), price=VALUES(price), original_price=VALUES(original_price), image=VALUES(image), tag=VALUES(tag), discount=VALUES(discount), fabric=VALUES(fabric), weave=VALUES(weave), length=VALUES(length), craft_time=VALUES(craft_time), origin=VALUES(origin), care=VALUES(care), description=VALUES(description)`,
        [p.id, p.name, p.category, p.price, p.original_price, p.rating, p.reviews_count, p.image, p.tag, p.discount, p.fabric, p.weave, p.length, p.craft_time, p.origin, p.care, p.description]
      );
    }

    console.log('[Database Sync] Completed sync of SQLite offline data into phpMyAdmin MySQL DB: "the_patola_art"!');
  } catch (err) {
    console.warn('[Database Sync Warning] Could not auto-sync SQLite data to MySQL:', err.message);
  }
}

// Initialize MySQL / phpMyAdmin database
async function initDatabase() {
  try {
    console.log(`[Database] Attempting connection to MySQL (phpMyAdmin) at ${DB_HOST}:${DB_USER}...`);
    
    // Connect to MySQL server first to create database
    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD
    });

    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await conn.end();

    // Create pool connected to the target database
    mysqlPool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    dbType = 'MySQL';
    console.log(`[Database] Successfully connected to phpMyAdmin (MySQL) DB: "${DB_NAME}"`);

    // Create Tables if not existing
    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        original_price DECIMAL(10, 2) NOT NULL,
        rating DECIMAL(3, 1) DEFAULT 4.8,
        reviews_count INT DEFAULT 0,
        image VARCHAR(255) NOT NULL,
        tag VARCHAR(50),
        discount VARCHAR(50),
        fabric VARCHAR(100),
        weave VARCHAR(100),
        length VARCHAR(100),
        craft_time VARCHAR(100),
        origin VARCHAR(100),
        care VARCHAR(100),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id VARCHAR(50) NOT NULL UNIQUE,
        user_name VARCHAR(100) NOT NULL,
        user_phone VARCHAR(20) NOT NULL,
        user_email VARCHAR(150) DEFAULT '',
        items TEXT NOT NULL,
        total_price DECIMAL(12, 2) NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        address TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Completed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Ensure user_email column exists on pre-existing MySQL table
    try {
      await mysqlPool.query(`ALTER TABLE orders ADD COLUMN user_email VARCHAR(150) DEFAULT '' AFTER user_phone;`);
    } catch (e) {}

    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_id VARCHAR(50) NOT NULL,
        user_name VARCHAR(100) NOT NULL,
        rating INT NOT NULL,
        comment TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Sync MySQL Products: Wipe removed sarees and upsert active 5 sarees
    await mysqlPool.query("DELETE FROM products WHERE id NOT IN ('patola-01', 'patola-02', 'patola-03', 'patola-04', 'patola-05', 'patola-06', 'patola-07')");
    for (const prod of initialProducts) {
      await mysqlPool.execute(`
        INSERT INTO products (id, name, category, price, original_price, rating, reviews_count, image, tag, discount, fabric, weave, length, craft_time, origin, care, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), price=VALUES(price), original_price=VALUES(original_price), image=VALUES(image), tag=VALUES(tag), discount=VALUES(discount), fabric=VALUES(fabric), weave=VALUES(weave), length=VALUES(length), craft_time=VALUES(craft_time), origin=VALUES(origin), care=VALUES(care), description=VALUES(description)
      `, prod);
    }

    // Seed MySQL Reviews if empty
    const [revRows] = await mysqlPool.query('SELECT COUNT(*) as count FROM reviews');
    if (revRows[0].count === 0) {
      console.log("[Database] Seeding initial reviews into phpMyAdmin MySQL...");
      for (const rev of initialReviews) {
        await mysqlPool.execute(`
          INSERT INTO reviews (product_id, user_name, rating, comment)
          VALUES (?, ?, ?, ?)
        `, rev);
      }
    }

    // Auto-sync any existing SQLite data to MySQL
    await syncSqliteToMysql();

  } catch (err) {
    console.warn(`[Database Warning] MySQL connection failed (${err.message}). Falling back to SQLite...`);
    dbType = 'SQLite';
    const dbPath = path.join(__dirname, 'nayan_patola_art.db');
    sqliteDb = new DatabaseSync(dbPath);
    console.log(`[Database] Connected to SQLite database file at: ${dbPath}`);

    // SQLite Table Setup
    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL,
        original_price REAL NOT NULL,
        rating REAL DEFAULT 4.8,
        reviews_count INTEGER DEFAULT 0,
        image TEXT NOT NULL,
        tag TEXT,
        discount TEXT,
        fabric TEXT,
        weave TEXT,
        length TEXT,
        craft_time TEXT,
        origin TEXT,
        care TEXT,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL UNIQUE,
        user_name TEXT NOT NULL,
        user_phone TEXT NOT NULL,
        items TEXT NOT NULL,
        total_price REAL NOT NULL,
        payment_method TEXT NOT NULL,
        address TEXT NOT NULL,
        status TEXT DEFAULT 'Completed',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id TEXT NOT NULL,
        user_name TEXT NOT NULL,
        rating INTEGER NOT NULL,
        comment TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Seed & Sync SQLite products
    sqliteDb.exec("DELETE FROM products WHERE id NOT IN ('patola-01', 'patola-02', 'patola-03', 'patola-04', 'patola-05', 'patola-06', 'patola-07');");
    const insertStmt = sqliteDb.prepare(`
      INSERT INTO products (id, name, category, price, original_price, rating, reviews_count, image, tag, discount, fabric, weave, length, craft_time, origin, care, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET name=excluded.name, category=excluded.category, price=excluded.price, original_price=excluded.original_price, image=excluded.image, tag=excluded.tag, discount=excluded.discount, fabric=excluded.fabric, weave=excluded.weave, length=excluded.length, craft_time=excluded.craft_time, origin=excluded.origin, care=excluded.care, description=excluded.description;
    `);
    initialProducts.forEach(prod => insertStmt.run(...prod));

    // Seed SQLite reviews
    const revCount = sqliteDb.prepare("SELECT COUNT(*) as count FROM reviews").get();
    if (revCount.count === 0) {
      const insertStmt = sqliteDb.prepare(`
        INSERT INTO reviews (product_id, user_name, rating, comment) VALUES (?, ?, ?, ?)
      `);
      initialReviews.forEach(rev => insertStmt.run(...rev));
    }
  }
}

// Start database setup
initDatabase();

// --- API ENDPOINTS ---

// 1. Health & Database Connectivity Check
app.get('/api/health', async (req, res) => {
  try {
    await dbQuery('SELECT 1');
    res.json({
      status: 'healthy',
      database: dbType === 'MySQL' ? 'phpMyAdmin (MySQL)' : 'SQLite3',
      dbName: DB_NAME,
      connected: true
    });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: err.message });
  }
});

// 2. User Login & Registration Endpoint
app.post('/api/login', async (req, res) => {
  const { name, phone } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and Mobile Number are required.' });
  }

  try {
    const existing = await dbQuery('SELECT * FROM users WHERE phone = ?', [phone]);
    if (!existing || existing.length === 0) {
      await dbQuery('INSERT INTO users (name, phone) VALUES (?, ?)', [name, phone]);
    }
    res.status(200).json({ success: true, message: 'User logged in and saved to database successfully.' });
  } catch (err) {
    console.error('Error logging user:', err.message);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// 3. Fetch All Products from Database
app.get('/api/products', async (req, res) => {
  try {
    const products = await dbQuery('SELECT * FROM products ORDER BY id ASC');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// --- AUTOMATED EMAIL SERVICE FOR ORDERS WITH PRODUCT PHOTOS ---
function getEmailConfig() {
  const configPath = path.join(__dirname, 'email_config.json');
  let config = {
    service: process.env.EMAIL_SERVICE || 'gmail',
    senderEmail: process.env.EMAIL_USER || '',
    senderAppPassword: process.env.EMAIL_PASS || ''
  };

  if (fs.existsSync(configPath)) {
    try {
      const fileData = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (fileData.senderEmail && fileData.senderEmail !== 'your-store-email@gmail.com') {
        config.senderEmail = fileData.senderEmail;
      }
      if (fileData.senderAppPassword && fileData.senderAppPassword !== 'your-16-digit-gmail-app-password') {
        config.senderAppPassword = fileData.senderAppPassword;
      }
      if (fileData.service) {
        config.service = fileData.service;
      }
    } catch (e) {
      console.warn('[Email Config] Error reading email_config.json:', e.message);
    }
  }

  return config;
}

async function createTransporter() {
  const config = getEmailConfig();

  if (config.senderEmail && config.senderAppPassword) {
    console.log(`[Email Service] Using configured sender email: ${config.senderEmail}`);
    return {
      transporter: nodemailer.createTransport({
        service: config.service || 'gmail',
        auth: {
          user: config.senderEmail,
          pass: config.senderAppPassword
        }
      }),
      fromEmail: config.senderEmail,
      isReal: true
    };
  }

  // Fallback to test SMTP (Ethereal) if custom credentials are not set yet
  try {
    const testAccount = await nodemailer.createTestAccount();
    return {
      transporter: nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      }),
      fromEmail: testAccount.user,
      isReal: false
    };
  } catch (err) {
    console.log('[Email Service] Test account creation skipped:', err.message);
    return null;
  }
}

async function sendOrderConfirmationEmail(orderData, reqHost) {
  const { orderId, userName, userPhone, userEmail, items, totalPrice, paymentMethod, address } = orderData;
  if (!userEmail) return;

  try {
    const mailRes = await createTransporter();
    if (!mailRes) return;
    const { transporter, fromEmail, isReal } = mailRes;

    const parsedItems = typeof items === 'string' ? JSON.parse(items) : items;
    const baseUrl = reqHost ? `http://${reqHost}` : 'http://localhost:3000';

    // Format HTML table rows with Product Photo
    const itemsHtml = parsedItems.map(item => {
      let imgPath = item.image;
      if (!imgPath) {
        const found = initialProducts.find(p => p[0] === item.id || p[1] === item.name);
        imgPath = found ? found[7] : 'images/patola_1.png';
      }
      const fullImgUrl = imgPath.startsWith('http') ? imgPath : `${baseUrl}/${imgPath}`;
      const itemQty = item.quantity || item.qty || 1;
      const itemPrice = item.price ? `₹${(item.price * itemQty).toLocaleString('en-IN')}` : '';

      return `
        <tr style="border-bottom:1px solid #E2E8F0;">
          <td style="padding:12px; width:90px; text-align:center;">
            <img src="${fullImgUrl}" alt="${item.name}" style="width:75px; height:75px; object-fit:cover; border-radius:8px; border:1px solid #CBD5E1;" />
          </td>
          <td style="padding:12px; font-family:'Helvetica Neue', Arial, sans-serif;">
            <div style="font-weight:700; color:#1E293B; font-size:15px; margin-bottom:4px;">${item.name}</div>
            <div style="font-size:13px; color:#64748B;">Quantity: <strong style="color:#7A001E;">${itemQty}</strong></div>
          </td>
          <td style="padding:12px; text-align:right; font-weight:800; color:#7A001E; font-size:15px;">
            ${itemPrice}
          </td>
        </tr>
      `;
    }).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - NAYAN PATOLA ART</title>
      </head>
      <body style="margin:0; padding:0; background-color:#F8FAFC; font-family:'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F8FAFC; padding:30px 10px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08); border:1px solid #E2E8F0;">
                
                <!-- Header Banner -->
                <tr>
                  <td style="background:linear-gradient(135deg, #7A001E, #4A0012); padding:30px; text-align:center; color:#FFFFFF;">
                    <div style="font-size:28px; margin-bottom:6px;">👑</div>
                    <h1 style="margin:0; font-size:24px; letter-spacing:1px; color:#D4AF37;">NAYAN PATOLA ART</h1>
                    <p style="margin:6px 0 0 0; font-size:13px; color:#FAF7F2; font-weight:600;">Authentic Heritage Handwoven Silk Sarees</p>
                  </td>
                </tr>

                <!-- Success Badge -->
                <tr>
                  <td style="padding:30px; text-align:center;">
                    <div style="width:60px; height:60px; background:#10B981; color:#ffffff; font-size:32px; border-radius:50%; line-height:60px; margin:0 auto 15px;">✓</div>
                    <h2 style="margin:0 0 8px 0; color:#1E293B; font-size:22px;">Order Confirmed Successfully!</h2>
                    <p style="margin:0; color:#64748B; font-size:14px;">Thank you <strong>${userName}</strong>! We have received your order and payment.</p>
                  </td>
                </tr>

                <!-- Order Details Card -->
                <tr>
                  <td style="padding:0 30px 20px 30px;">
                    <div style="background:#FAF7F2; border:1px solid #E2E8F0; border-radius:12px; padding:16px 20px;">
                      <table width="100%">
                        <tr>
                          <td style="font-size:14px; color:#475569;">Order ID: <strong style="color:#7A001E; font-size:15px;">#${orderId}</strong></td>
                          <td align="right" style="font-size:13px; color:#10B981; font-weight:700;">STATUS: CONFIRMED</td>
                        </tr>
                        <tr>
                          <td style="font-size:13px; color:#475569; padding-top:6px;">Payment Method: <strong>${paymentMethod.toUpperCase()}</strong></td>
                          <td align="right" style="font-size:13px; color:#475569; padding-top:6px;">Date: <strong>${new Date().toLocaleDateString('en-IN')}</strong></td>
                        </tr>
                      </table>
                    </div>
                  </td>
                </tr>

                <!-- Ordered Products Section -->
                <tr>
                  <td style="padding:0 30px 10px 30px;">
                    <h3 style="margin:0 0 12px 0; color:#7A001E; font-size:16px; border-bottom:2px solid #7A001E; padding-bottom:6px;">🛍️ Items Ordered</h3>
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                      ${itemsHtml}
                    </table>
                  </td>
                </tr>

                <!-- Total Amount & Shipping Address -->
                <tr>
                  <td style="padding:20px 30px 30px 30px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="55%" valign="top" style="padding-right:15px;">
                          <h4 style="margin:0 0 6px 0; color:#1E293B; font-size:14px;">📍 Delivery Address:</h4>
                          <p style="margin:0; font-size:13px; color:#475569; line-height:1.5; background:#F8FAFC; padding:10px; border-radius:8px; border:1px solid #E2E8F0;">
                            ${address}<br/>
                            <strong>Mobile:</strong> ${userPhone || 'N/A'}<br/>
                            <strong>Email:</strong> ${userEmail}
                          </p>
                        </td>
                        <td width="45%" valign="top" align="right">
                          <div style="background:#FAF7F2; padding:15px; border-radius:12px; border:1px solid #D4AF37; text-align:right;">
                            <span style="font-size:13px; color:#64748B;">Total Amount Paid:</span><br/>
                            <strong style="font-size:22px; color:#7A001E;">₹${parseFloat(totalPrice).toLocaleString('en-IN')}</strong>
                            <div style="font-size:11px; color:#10B981; font-weight:700; margin-top:4px;">✓ Free Express Delivery Included</div>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer Banner -->
                <tr>
                  <td style="background:#FAF7F2; padding:20px 30px; text-align:center; border-top:1px solid #E2E8F0; font-size:13px; color:#64748B;">
                    <p style="margin:0 0 8px 0; font-weight:600; color:#1E293B;">Need Help with your order?</p>
                    <a href="https://wa.me/918780591236?text=Hi%20Nayan%20Patola%20Art,%20query%20regarding%20Order%20ID%20${orderId}" style="display:inline-block; background:#25D366; color:#ffffff; text-decoration:none; padding:8px 18px; border-radius:20px; font-weight:700; font-size:12px;">💬 Chat on WhatsApp (+91 8780591236)</a>
                    <p style="margin:12px 0 0 0; font-size:11px; color:#94A3B8;">© NAYAN PATOLA ART - Authentic Heritage Silk Weaving Hub, Gujarat, India.</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const info = await transporter.sendMail({
      from: `"NAYAN PATOLA ART" <${fromEmail}>`,
      to: userEmail,
      subject: `👑 Order Confirmed #${orderId} - NAYAN PATOLA ART`,
      html: htmlContent
    });

    console.log(`=================================================================`);
    console.log(`  [Email Service] Order Confirmation Email Dispatched!`);
    console.log(`  To Recipient: ${userEmail}`);
    console.log(`  Order ID:     ${orderId}`);
    console.log(`  Message ID:   ${info.messageId}`);
    if (isReal) {
      console.log(`  🟢 Delivered directly to real inbox (${userEmail})!`);
    } else if (info.testMessageUrl) {
      console.log(`  Preview Link: ${info.testMessageUrl}`);
      console.log(`  💡 TIP: To deliver directly to customer Gmail inboxes, enter your store email & app password in email_config.json`);
    }
    console.log(`=================================================================`);
  } catch (err) {
    console.error('[Email Service Error]', err.message);
  }
}

// 4. Place Cart Purchase Order
app.post('/api/place-order', async (req, res) => {
  const { orderId, userName, userPhone, userEmail, items, totalPrice, paymentMethod, address } = req.body;
  
  if (!orderId || !userName || !totalPrice || !paymentMethod || !address) {
    return res.status(400).json({ error: 'Missing required order fields.' });
  }

  try {
    const itemsJson = typeof items === 'string' ? items : JSON.stringify(items);
    await dbQuery(`
      INSERT INTO orders (order_id, user_name, user_phone, user_email, items, total_price, payment_method, address, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Completed')
    `, [orderId, userName, userPhone || '', userEmail || '', itemsJson, totalPrice, paymentMethod, address]);

    // Send Automated Email Confirmation with Product Photo
    sendOrderConfirmationEmail(req.body, req.headers.host);

    res.status(201).json({ success: true, message: 'Order logged into database & confirmation email dispatched successfully.' });
  } catch (err) {
    console.error('Error placing order:', err.message);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// 5. Submit Customer Review with 5-Star Rating
app.post('/api/reviews', async (req, res) => {
  const { productId, userName, rating, comment } = req.body;

  if (!productId || !userName || !rating || !comment) {
    return res.status(400).json({ error: 'Missing required review fields.' });
  }

  try {
    await dbQuery(`
      INSERT INTO reviews (product_id, user_name, rating, comment)
      VALUES (?, ?, ?, ?)
    `, [productId, userName, parseInt(rating), comment]);

    res.status(201).json({ success: true, message: 'Review saved to database successfully.' });
  } catch (err) {
    console.error('Error saving review:', err.message);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// 6. Fetch Product Customer Reviews
app.get('/api/reviews/:productId', async (req, res) => {
  const { productId } = req.params;
  try {
    const reviews = await dbQuery('SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', [productId]);
    res.json(reviews);
  } catch (err) {
    console.error('Error fetching reviews:', err.message);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// --- ADMIN & DATABASE INSPECTOR ENDPOINTS ---

// Admin Summary
app.get('/api/admin/summary', async (req, res) => {
  try {
    const totalSalesRes = await dbQuery('SELECT SUM(total_price) AS sum FROM orders WHERE status != "Cancelled"');
    const ordersCountRes = await dbQuery('SELECT COUNT(*) AS count FROM orders');
    const usersCountRes = await dbQuery('SELECT COUNT(*) AS count FROM users');
    const reviewsCountRes = await dbQuery('SELECT COUNT(*) AS count FROM reviews');

    const totalSales = totalSalesRes[0] ? (parseFloat(totalSalesRes[0].sum) || 0) : 0;
    const ordersCount = ordersCountRes[0] ? (parseInt(ordersCountRes[0].count) || 0) : 0;
    const usersCount = usersCountRes[0] ? (parseInt(usersCountRes[0].count) || 0) : 0;
    const reviewsCount = reviewsCountRes[0] ? (parseInt(reviewsCountRes[0].count) || 0) : 0;

    res.json({
      totalSales,
      ordersCount,
      usersCount,
      reviewsCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Orders list
app.get('/api/admin/orders', async (req, res) => {
  try {
    const orders = await dbQuery('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Users list
app.get('/api/admin/users', async (req, res) => {
  try {
    const users = await dbQuery('SELECT * FROM users ORDER BY created_at DESC');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: All Reviews list
app.get('/api/admin/reviews', async (req, res) => {
  try {
    const reviews = await dbQuery('SELECT * FROM reviews ORDER BY created_at DESC');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete a Review
app.delete('/api/admin/reviews/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbQuery('DELETE FROM reviews WHERE id = ?', [id]);
    res.json({ success: true, message: 'Review deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Update Order Status
app.put('/api/admin/orders/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status required' });

  try {
    await dbQuery('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: 'Order status updated in phpMyAdmin database.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete an Order
app.delete('/api/admin/orders/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbQuery('DELETE FROM orders WHERE id = ?', [id]);
    res.json({ success: true, message: 'Order deleted from phpMyAdmin database successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete a User
app.delete('/api/admin/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbQuery('DELETE FROM users WHERE id = ?', [id]);
    res.json({ success: true, message: 'User deleted from phpMyAdmin database successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Add New Product
app.post('/api/admin/products', async (req, res) => {
  const { id, name, category, price, original_price, rating, reviews_count, image, tag, discount, fabric, weave, length, craft_time, origin, care, description } = req.body;
  if (!id || !name || !price || !category) {
    return res.status(400).json({ error: 'Product ID, Name, Category, and Price are required.' });
  }

  try {
    await dbQuery(`
      INSERT INTO products (id, name, category, price, original_price, rating, reviews_count, image, tag, discount, fabric, weave, length, craft_time, origin, care, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id, name, category, parseFloat(price), parseFloat(original_price || price),
      parseFloat(rating || 4.8), parseInt(reviews_count || 0), image || 'images/patola_1.png',
      tag || 'New Arrival', discount || '10% OFF', fabric || '100% Pure Silk',
      weave || 'Handloom Ikat', length || '5.5 Meters', craft_time || '3 Months',
      origin || 'Patan / Rajkot, Gujarat', care || 'Dry Clean Only', description || name
    ]);
    res.status(201).json({ success: true, message: 'New Product added to phpMyAdmin database successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete a Product
app.delete('/api/admin/products/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbQuery('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true, message: 'Product deleted from phpMyAdmin database successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Database Raw Inspector (Returns all database tables data for localhost view)
app.get('/api/admin/database', async (req, res) => {
  try {
    const users = await dbQuery('SELECT * FROM users');
    const orders = await dbQuery('SELECT * FROM orders');
    const reviews = await dbQuery('SELECT * FROM reviews');
    const products = await dbQuery('SELECT * FROM products');

    res.json({
      database: dbType === 'MySQL' ? 'phpMyAdmin (MySQL)' : 'SQLite3',
      dbName: DB_NAME,
      connected: true,
      tables: {
        users,
        orders,
        reviews,
        products
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Manual Database Sync (Sync SQLite offline records to MySQL)
app.post('/api/admin/sync', async (req, res) => {
  try {
    if (dbType !== 'MySQL' || !mysqlPool) {
      return res.status(400).json({ error: 'MySQL phpMyAdmin connection is not active right now. Please start XAMPP MySQL and restart server.' });
    }
    await syncSqliteToMysql();
    res.json({ success: true, message: 'SQLite data successfully synced into phpMyAdmin MySQL database ("the_patola_art")!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server Listener
app.listen(PORT, () => {
  console.log(`=================================================================`);
  console.log(`  NAYAN PATOLA ART Full Stack Web App & Backend Server Running!`);
  console.log(`  Local Website URL:  http://localhost:${PORT}`);
  console.log(`  Admin & DB Portal: http://localhost:${PORT}/admin.html`);
  console.log(`  Database Connected: ${dbType} ("${DB_NAME}")`);
  console.log(`=================================================================`);
});
