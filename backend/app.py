# app.py
import os
from flask import Flask, jsonify
from config import Config
from data_training import train_nmf_model
from models import db
from flask_migrate import Migrate
from flask_cors import CORS
from flask_jwt_extended import JWTManager

# import semua blueprint
from routes.users import users_bp
from routes.orders import orders_bp
from routes.payments import payments_bp
from routes.shoes import shoes_bp
from routes.categories import categories_bp
from routes.cart import cart_bp
from routes.wishlist import wishlist_bp
from routes.userInteraction import user_interaction_bp
from routes.shoeRecomendation import shoe_recommendation_bp

# Inisialisasi aplikasi Flask
app = Flask(__name__)
app.config.from_object(Config)

# Konfigurasi untuk JWT
app.config['JWT_SECRET_KEY'] = '9b1df6b4d7f2c3b58d1b6398c0f47a9a7a3e8d2b4f6a1e3f'
app.config['JWT_TOKEN_LOCATION'] = ['headers']
app.config['JWT_HEADER_NAME'] = 'Authorization'
app.config['JWT_HEADER_TYPE'] = 'Bearer'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = False  # Token never expires

# Inisialisasi database & migrasi
db.init_app(app)
migrate = Migrate(app, db)

# Inisialisasi JWTManager
jwt = JWTManager(app)

# ⚠️ PERBAIKAN CORS: Harus explicitly allow Authorization header
# Production-ready CORS
if os.environ.get('RAILWAY_ENVIRONMENT'):
    # Production (Railway)
    allowed_origins = [
        "https://rnr-webstore-6g88xzlnr-mahendra-kirana-mbs-projects.vercel.app",
        "https://rnr-webstore-3pybq4g06-mahendra-kirana-mbs-projects.vercel.app",
        "https://rnr-webstore-bofx44evs-mahendra-kirana-mbs-projects.vercel.app",
        "*.vercel.app"
    ]
else:
    # Development
    allowed_origins = ["http://localhost:3000"]

CORS(app, resources={
    r"/api/*": {
        "origins": allowed_origins,
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"],
        "expose_headers": ["Content-Type"],
        "supports_credentials": True,
        "max_age": 3600
    }
})


# =============== ROUTE KHUSUS TRAINING ===============
@app.route('/api/train_recommendation', methods=['POST'])
def train_recommendation():
    """
    Endpoint untuk memulai proses training NMF model.
    Dipanggil saat tab rekomendasi di frontend ditekan.
    """
    try:
        train_nmf_model()
        return jsonify({"message": "Model training successfully completed!"}), 200
    except Exception as e:
        app.logger.error(f'Error saat melatih model: {str(e)}')
        return jsonify({"error": str(e)}), 500


# =============== ROOT ROUTE FOR HEALTHCHECK ===============
@app.route('/')
def health_check():
    """Health check endpoint for Railway"""
    return jsonify({
        "status": "ok",
        "message": "RNR Backend API is running!",
        "service": "RNR Webstore Backend",
        "version": "1.0.0"
    }), 200

# =============== REGISTER BLUEPRINTS ===============
app.register_blueprint(users_bp)
app.register_blueprint(orders_bp)
app.register_blueprint(payments_bp)
app.register_blueprint(shoes_bp)
app.register_blueprint(categories_bp)
app.register_blueprint(cart_bp)
app.register_blueprint(wishlist_bp)
app.register_blueprint(user_interaction_bp)
app.register_blueprint(shoe_recommendation_bp)


# =============== GLOBAL ERROR HANDLER ===============
@app.errorhandler(404)
def not_found_error(error):
    return jsonify({"message": "Resource not found"}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({"message": "Internal server error"}), 500


# =============== JWT ERROR HANDLERS (IMPROVED) ===============
@jwt.unauthorized_loader
def missing_token_callback(err):
    """Dipanggil kalau token tidak dikirim (Authorization header kosong)"""
    print(f"⚠️ MISSING TOKEN: {err}")
    return jsonify({
        "message": "Missing Authorization Header",
        "detail": str(err)
    }), 401

@jwt.invalid_token_loader
def invalid_token_callback(err):
    """Dipanggil kalau format token salah / bukan JWT yang valid"""
    print(f"❌ INVALID TOKEN: {err}")
    print(f"   Error type: {type(err)}")
    return jsonify({
        "message": "Invalid token - signature verification failed",
        "detail": str(err),
        "hint": "Token mungkin corrupted atau JWT_SECRET_KEY berbeda"
    }), 422

@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    """Dipanggil kalau token sudah expired"""
    print(f"⏰ EXPIRED TOKEN for user_id: {jwt_payload.get('sub')}")
    return jsonify({
        "message": "Token has expired",
        "hint": "Please login again"
    }), 401

@jwt.revoked_token_loader
def revoked_token_callback(jwt_header, jwt_payload):
    """Dipanggil kalau token sudah di-revoke"""
    print(f"🚫 REVOKED TOKEN for user_id: {jwt_payload.get('sub')}")
    return jsonify({
        "message": "Token has been revoked"
    }), 401


# # =============== DEBUG: Print semua routes saat startup ===============
# @app.before_request
# def show_routes():
#     print("\n" + "="*70)
#     print("📍 REGISTERED ROUTES:")
#     print("="*70)
#     for rule in app.url_map.iter_rules():
#         methods = ','.join(sorted(rule.methods - {'HEAD', 'OPTIONS'}))
#         print(f"{methods:20s} {rule.rule}")
#     print("="*70 + "\n")


# =============== ENTRY POINT ===============
if __name__ == '__main__':
    # Optional: Auto-create tables
    # with app.app_context():
    #     db.create_all()

    # Get port from environment (for Railway) or default to 5000
    port = int(os.environ.get('PORT', 5000))

    print("\nStarting Flask Server...")
    print(f"JWT_SECRET_KEY configured: {'OK' if app.config.get('JWT_SECRET_KEY') else 'MISSING'}")
    print(f"Environment: {'Production (Railway)' if os.environ.get('RAILWAY_ENVIRONMENT') else 'Development'}")
    print(f"Server running on: http://0.0.0.0:{port}\n")

    # Run with production settings on Railway
    debug_mode = False if os.environ.get('RAILWAY_ENVIRONMENT') else True
    app.run(host='0.0.0.0', port=port, debug=debug_mode)