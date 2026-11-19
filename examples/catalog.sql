-- Available products
SELECT id, label, stock
FROM products
WHERE stock > 0 AND label <> 'Archived';
