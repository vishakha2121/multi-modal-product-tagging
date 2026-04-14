"""
Generate dummy products with random tags for testing.
Inserts into SQLite database directly.
"""

import sqlite3
import random
import os

DB_PATH = os.path.join(os.path.dirname(__file__), '../database/products.db')
TAGS = ['cotton', 'leather', 'vintage', 'wireless', 'waterproof', 'formal', 'casual', 'summer', 'winter', 'sports']

def generate_dummy_products(n=100):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    # Ensure tags exist
    for tag in TAGS:
        cursor.execute("INSERT OR IGNORE INTO tags (name) VALUES (?)", (tag,))
    conn.commit()
    
    # Get tag ids
    cursor.execute("SELECT id, name FROM tags")
    tag_map = {name: id_ for id_, name in cursor.fetchall()}
    
    for i in range(n):
        name = f"Dummy Product {i+1}"
        desc = f"Description for product {i+1}"
        cursor.execute("INSERT INTO products (name, description) VALUES (?, ?)", (name, desc))
        product_id = cursor.lastrowid
        # Assign 2-4 random tags
        num_tags = random.randint(2, 4)
        selected_tags = random.sample(TAGS, num_tags)
        for tag_name in selected_tags:
            tag_id = tag_map[tag_name]
            cursor.execute("INSERT OR IGNORE INTO product_tag (product_id, tag_id) VALUES (?, ?)", (product_id, tag_id))
    conn.commit()
    conn.close()
    print(f"Inserted {n} dummy products with random tags.")

if __name__ == "__main__":
    generate_dummy_products(100)