-- Insert default tags
INSERT OR IGNORE INTO tags (name) VALUES 
('cotton'), ('leather'), ('vintage'), ('wireless'), ('waterproof'),
('formal'), ('casual'), ('summer'), ('winter'), ('sports');

-- Insert sample products
INSERT OR IGNORE INTO products (name, description) VALUES 
('Blue Cotton Shirt', 'Soft breathable cotton shirt for summer'),
('Leather Jacket', 'Genuine leather vintage style jacket'),
('Wireless Headphones', 'Noise cancelling bluetooth headphones');

-- Assign tags (assuming product IDs 1,2,3 and tag names as above)
-- For product 1: cotton, casual, summer
INSERT OR IGNORE INTO product_tag (product_id, tag_id) 
SELECT 1, id FROM tags WHERE name IN ('cotton', 'casual', 'summer');

-- For product 2: leather, vintage, winter
INSERT OR IGNORE INTO product_tag (product_id, tag_id) 
SELECT 2, id FROM tags WHERE name IN ('leather', 'vintage', 'winter');

-- For product 3: wireless, sports
INSERT OR IGNORE INTO product_tag (product_id, tag_id) 
SELECT 3, id FROM tags WHERE name IN ('wireless', 'sports');