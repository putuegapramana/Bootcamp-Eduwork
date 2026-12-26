
-- =====================================
-- DATABASE ECOMMERCE
-- QUERY CRUD TABEL PRODUCTS
-- =====================================

USE ecommerce;

-- 1. CREATE (Menambahkan produk)
INSERT INTO products
(name, description, image, price, quantity, category_id)
VALUES
(
    'Keyboard Mechanical',
    'Keyboard mechanical untuk komputer',
    'keyboard.jpg',
    450000,
    20,
    1
);

-- 2. READ (Membaca seluruh produk)
SELECT * FROM products;

-- 3. UPDATE (Mengubah data produk)
UPDATE products
SET
    price = 500000,
    quantity = 25
WHERE id = 6;

-- 4. DELETE (Menghapus produk)
DELETE FROM products
WHERE id = 6;
