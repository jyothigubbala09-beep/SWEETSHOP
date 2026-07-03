-- SQLite/Standard SQL Schema DDL for Sri Manjunatha Sweets

PRAGMA foreign_keys = OFF;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;

PRAGMA foreign_keys = ON;

-- 1. Products Table
CREATE TABLE products (
    id TEXT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(255),
    is_available BOOLEAN NOT NULL DEFAULT 1
);

-- 2. Orders Table
CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    shipping_address TEXT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    order_status VARCHAR(50) NOT NULL CHECK(order_status IN ('Pending', 'Processing', 'Completed')) DEFAULT 'Pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 3. Order Items Table (Relational Mapping detailing product, quantity and unit_price)
CREATE TABLE order_items (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK(quantity > 0),
    unit_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

-- Note: In databases that support JSON columns (like SQLite 3.38+, PostgreSQL, MySQL),
-- the 'orders' table could store order_items in a single JSON column as:
-- 'order_items TEXT' (and validated with JSON_VALID(order_items)).
-- However, the normalized 'order_items' table structure above is more scalable and maintains relational integrity.
