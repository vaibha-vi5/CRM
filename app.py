from flask import Flask
from flask_cors import CORS
from routes.auth_routes import auth_bp
from routes.product_routes import product_bp
from routes.order_routes import order_bp 

# 1️⃣ Create the Flask app first
app = Flask(__name__)
CORS(app)  # Allow frontend (React) to access backend

# 2️⃣ Register blueprints after app is created
app.register_blueprint(auth_bp)
app.register_blueprint(product_bp)
app.register_blueprint(order_bp)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
