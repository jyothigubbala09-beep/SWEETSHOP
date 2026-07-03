-- SQL Seeds for Sri Manjunatha Sweets Catalog

DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM products;

-- Seed Products
INSERT INTO products (id, name, description, price, category, image_url, is_available) VALUES
('prod-mysore-pak', 'Premium Mysore Pak', 'Traditional royal sweet of Karnataka made with pure aromatic ghee, premium gram flour, and sugar, melting-in-the-mouth texture.', 450.00, 'Mysore Sweets', '/images/mysore_pak.jpg', 1),
('prod-kaju-katli', 'Premium Kaju Katli', 'Rich and delicious diamond-shaped cashew fudge finished with edible silver leaf, crafted for festivals and special occasions.', 600.00, 'Festival Specials', '/images/kaju_katli.jpg', 1),
('prod-shahi-mithai', 'Shahi Mithai Box', 'A luxury royal selection of assorted gold-leaf pedas, badam barfis, and rich dry fruit sweets in a velvet purple-gold presentation box.', 850.00, 'Gift Boxes', '/images/shahi_box.jpg', 1),
('prod-ladoos', 'Assorted Ladoos', 'A premium collection of fine motichoor, besan, and dry fruit ladoos slow-cooked and hand-rolled in aromatic cow ghee.', 380.00, 'Festival Specials', '/images/assorted_ladoos.jpg', 1),
('prod-dharwad-peda', 'Authentic Dharwad Peda', 'Rich, caramelized milk solids slow-cooked and rolled in sugar crystals, a legendary delicacy of Karnataka.', 400.00, 'Mysore Sweets', '/images/dharwad_peda.jpg', 1),
('prod-dry-fruit-box', 'Dry Fruit Magic Box', 'Sugar-free luxury bites crafted with premium figs, dates, almonds, pistachios, and cashews, packed in an elegant presentation box.', 1200.00, 'Gift Boxes', '/images/dry_fruit_box.jpg', 1);
