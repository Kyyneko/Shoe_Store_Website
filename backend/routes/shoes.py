from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, create_access_token, get_jwt_identity
from datetime import datetime
from models import db, ShoeDetail, ShoeCategory, User
import pytz
from werkzeug.security import check_password_hash

shoes_bp = Blueprint('shoes', __name__)

# Fungsi untuk mendapatkan waktu WITA
def get_current_time_wita():
    wita_tz = pytz.timezone('Asia/Makassar')
    return datetime.now(wita_tz)

# ============================
# LOGIN – GENERATE JWT TOKEN
# ============================
@shoes_bp.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}

    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'message': 'Username dan password wajib diisi'}), 400

    user = User.query.filter_by(username=username).first()

    if not user:
        # Username tidak ditemukan
        return jsonify({'message': 'Invalid credentials'}), 401

    # --- PILIH SALAH SATU CARA CEK PASSWORD ---
    # 1) Kalau password di DB disimpan plain-text (tidak disarankan):
    # if user.password != password:

    # 2) Kalau password di-hash pakai werkzeug.security.generate_password_hash:
    if not check_password_hash(user.password, password):
        return jsonify({'message': 'Invalid credentials'}), 401

    # Pastikan nama field ID user sesuai dengan model-mu:
    # misalnya di model: id_user = db.Column(db.Integer, primary_key=True)
    user_id = getattr(user, 'id_user', None) or getattr(user, 'id', None)

    if user_id is None:
        return jsonify({'message': 'Konfigurasi model User tidak memiliki field id_user/id'}), 500

    access_token = create_access_token(identity=user_id)
    return jsonify(access_token=access_token), 200


# ============================
# CRUD SHOE DETAIL (PROTECTED)
# ============================

@shoes_bp.route('/api/shoes', methods=['POST'])
@jwt_required()
def add_shoe_detail():
    data = request.get_json() or {}

    # Validasi input minimal
    required_fields = ['category_id', 'shoe_name', 'shoe_price', 'shoe_size', 'stock']
    missing = [f for f in required_fields if f not in data]
    if missing:
        return jsonify({'message': f'Field berikut wajib diisi: {", ".join(missing)}'}), 400

    category = ShoeCategory.query.get(data['category_id'])
    if not category:
        return jsonify({'message': 'Category ID does not exist'}), 400

    new_shoe = ShoeDetail(
        category_id=data['category_id'],
        shoe_name=data['shoe_name'],
        shoe_price=data['shoe_price'],
        shoe_size=data['shoe_size'],
        stock=data['stock'],
        date_added=get_current_time_wita(),
        last_updated=get_current_time_wita()
    )

    db.session.add(new_shoe)
    db.session.commit()

    return jsonify({
        'message': 'Shoe detail added successfully',
        'shoe_detail_id': new_shoe.shoe_detail_id
    }), 201


@shoes_bp.route('/api/shoes/<int:shoe_detail_id>', methods=['PUT'])
@jwt_required()
def update_shoe_detail(shoe_detail_id):
    data = request.get_json() or {}

    shoe = ShoeDetail.query.get(shoe_detail_id)
    if not shoe:
        return jsonify({'message': 'Shoe detail not found'}), 404

    if 'category_id' in data:
        category = ShoeCategory.query.get(data['category_id'])
        if not category:
            return jsonify({'message': 'Category ID does not exist'}), 400
        shoe.category_id = data['category_id']

    shoe.shoe_name = data.get('shoe_name', shoe.shoe_name)
    shoe.shoe_price = data.get('shoe_price', shoe.shoe_price)
    shoe.shoe_size = data.get('shoe_size', shoe.shoe_size)
    shoe.stock = data.get('stock', shoe.stock)
    shoe.last_updated = get_current_time_wita()

    db.session.commit()
    return jsonify({'message': 'Shoe detail updated successfully'}), 200


@shoes_bp.route('/api/shoes/<int:shoe_detail_id>', methods=['DELETE'])
@jwt_required()
def delete_shoe_detail(shoe_detail_id):
    shoe = ShoeDetail.query.get(shoe_detail_id)
    if not shoe:
        return jsonify({'message': 'Shoe detail not found'}), 404

    db.session.delete(shoe)
    db.session.commit()
    return jsonify({'message': 'Shoe detail deleted successfully'}), 200


@shoes_bp.route('/api/shoes/<int:shoe_detail_id>', methods=['GET'])
@jwt_required()
def get_shoe_detail(shoe_detail_id):
    shoe = ShoeDetail.query.get(shoe_detail_id)
    if not shoe:
        return jsonify({'message': 'Shoe detail not found'}), 404

    return jsonify({
        'shoe_detail_id': shoe.shoe_detail_id,
        'category_id': shoe.category_id,
        'shoe_name': shoe.shoe_name,
        'shoe_price': shoe.shoe_price,
        'shoe_size': shoe.shoe_size,
        'stock': shoe.stock,
        'date_added': shoe.date_added,
        'last_updated': shoe.last_updated
    }), 200


@shoes_bp.route('/api/shoes', methods=['GET'])
@jwt_required()
def get_all_shoes():
    shoes = ShoeDetail.query.all()

    if not shoes:
        return jsonify({'message': 'No Shoe detail found'}), 404

    result = []
    for shoe in shoes:
        result.append({
            'shoe_detail_id': shoe.shoe_detail_id,
            'category_id': shoe.category_id,
            'shoe_name': shoe.shoe_name,
            'shoe_price': shoe.shoe_price,
            'shoe_size': shoe.shoe_size,
            'stock': shoe.stock,
            'date_added': shoe.date_added,
            'last_updated': shoe.last_updated
        })

    return jsonify(result), 200
