
# add_products.py
# -----------------------------
# Script to add sample products to the database

from models.product_model import create_product

# Sample products to insert
products = [
    {"name": "Product A", "price": 100},
    {"name": "Product B", "price": 200},
    {"name": "Product C", "price": 150},
    {"name": "Product D", "price": 250},
]

if __name__ == "__main__":
    for prod in products:
        prod_id = create_product(prod["name"], prod["price"])
        print(f"Inserted {prod['name']} with ID {prod_id}")

    print("All products added successfully!")

