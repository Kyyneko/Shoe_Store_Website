from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models import db, User
from datetime import datetime
import pytz

users_bp = Blueprint('users', __name__)

def get_current_time_wita():
    wita_tz = pytz.timezone('Asia/Makassar')
    return datetime.now(wita_tz)


# ========== REGISTER ==========
@users_bp.route('/api/users/register', methods=['POST'])
def register():
    data = request.get_json() or {}

    # Validasi input
    if not data.get('username') or not data.get('password') or not data.get('email'):
        return jsonify({'message': 'Username, password, and email are required'}), 400

    # Cek apakah username sudah ada
    existing_user = User.query.filter_by(username=data['username']).first()
    if existing_user:
        return jsonify({'message': 'Username already exists'}), 409

    # (opsional) cek email juga
    existing_email = User.query.filter_by(email=data['email']).first()
    if existing_email:
        return jsonify({'message': 'Email already exists'}), 409

    # Hash password
    hashed_password = generate_password_hash(data['password'], method='pbkdf2:sha256')

    # Buat pengguna baru
    new_user = User(
        username=data['username'],
        password=hashed_password,
        email=data['email'],
        first_name=data.get('first_name'),
        last_name=data.get('last_name'),
        role=data.get('role', 'User'),
        date_added=get_current_time_wita(),
        last_updated=get_current_time_wita(),
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message': 'User registered successfully'}), 201


# ========== LOGIN (FIXED) ==========
@users_bp.route('/api/users/login', methods=['POST'])
def login():
    data = request.get_json() or {}

    if not data.get('username') or not data.get('password'):
        return jsonify({'message': 'Username and password are required'}), 400

    user = User.query.filter_by(username=data['username']).first()

    if user and check_password_hash(user.password, data['password']):
        # ✅ PERBAIKAN: Convert user_id ke string untuk JWT identity
        access_token = create_access_token(identity=str(user.user_id))
        
        print(f"✅ Login successful for user: {user.username} (ID: {user.user_id})")
        print(f"   Token created with identity: {str(user.user_id)}")
        
        return jsonify({
            'message': 'Login successful',
            'access_token': access_token,
            'username': user.username,
            'role': user.role,
            'user_id': user.user_id  # Kirim sebagai number ke frontend (aman)
        }), 200

    print(f"❌ Login failed for username: {data.get('username')}")
    return jsonify({'message': 'Invalid credentials'}), 401


# ========== UPDATE PROFILE ==========
@users_bp.route('/api/users/profile/<int:user_id>', methods=['PUT'])
@jwt_required()
def update_profile(user_id):
    # ✅ get_jwt_identity() sekarang return string, convert ke int
    current_user_id = int(get_jwt_identity())
    
    if current_user_id != user_id:
        return jsonify({'message': 'Permission denied'}), 403

    data = request.get_json() or {}
    user = User.query.get(user_id)

    if not user:
        return jsonify({'message': 'User not found'}), 404

    # Cek apakah username sudah digunakan oleh user lain
    new_username = data.get('username', user.username)
    existing_user = User.query.filter(
        User.username == new_username,
        User.user_id != user_id
    ).first()
    if existing_user:
        return jsonify({'message': 'Username already exists'}), 409

    user.username = new_username
    user.email = data.get('email', user.email)
    user.first_name = data.get('first_name', user.first_name)
    user.last_name = data.get('last_name', user.last_name)
    user.address = data.get('address', user.address)
    user.phone = data.get('phone', user.phone)
    user.last_updated = get_current_time_wita()

    db.session.commit()
    return jsonify({'message': 'Profile updated successfully'}), 200


# ========== LOGOUT (dummy, stateless JWT) ==========
@users_bp.route('/api/users/logout', methods=['POST'])
@jwt_required()
def logout():
    # Kalau mau bener-bener "revoke", perlu implement blocklist.
    current_user_id = get_jwt_identity()
    print(f"🚪 User {current_user_id} logged out")
    return jsonify({'message': 'Logged out successfully'}), 200


# ========== GET USER BY ID ==========
@users_bp.route('/api/users/<int:user_id>', methods=['GET'])
@jwt_required()
def get_user(user_id):
    user = User.query.get(user_id)
    if user:
        return jsonify({
            'user_id': user.user_id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'address': user.address,
            'phone': user.phone,
            'role': user.role,
            'date_added': user.date_added.isoformat() if user.date_added else None,
            'last_updated': user.last_updated.isoformat() if user.last_updated else None
        }), 200
    return jsonify({'message': 'User not found'}), 404


# ========== GET ALL USERS ==========
@users_bp.route('/api/users', methods=['GET'])
# @jwt_required()  # aktifkan kalau mau restrict
def get_users():
    users = User.query.all()
    if not users:
        return jsonify({'message': 'No users found'}), 404

    result = [{
        'user_id': user.user_id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
        'address': user.address,
        'phone': user.phone,
        'role': user.role,
        'date_added': user.date_added.isoformat() if user.date_added else None,
        'last_updated': user.last_updated.isoformat() if user.last_updated else None
    } for user in users]

    return jsonify(result), 200


# ========== DELETE USER ==========
@users_bp.route('/api/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    # Cek role admin (optional tapi recommended)
    current_user_id = int(get_jwt_identity())
    current_user = User.query.get(current_user_id)
    
    if not current_user or current_user.role != "Admin":
        return jsonify({'message': 'Admin access required'}), 403

    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'User not found'}), 404

    db.session.delete(user)
    db.session.commit()
    
    print(f"🗑️ User {user_id} deleted by admin {current_user_id}")
    return jsonify({'message': 'User deleted successfully'}), 200