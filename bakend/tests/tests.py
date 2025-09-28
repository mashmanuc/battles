# Сторонні бібліотеки
from bson import ObjectId
from flask import Blueprint, jsonify
import base64
import logging

# Локальні модулі
from mongo_config import mongo_url

battles = Blueprint('battles', __name__)

# Налаштування логера
logger = logging.getLogger(__name__)
logger.setLevel(logging.ERROR)

# Допоміжна функція для конвертації ObjectId в рядок для JSON-сумісності
def mongo_to_json(data):
    if isinstance(data, list):
        return [mongo_to_json(item) for item in data]
    if isinstance(data, dict):
        for key, value in data.items():
            if isinstance(value, ObjectId):
                data[key] = str(value)
            else:
                data[key] = mongo_to_json(value)
    return data


@battles.route('/api/battles/<string:algeo_name>')
def get_test_list(algeo_name):
    """Повертає список доступних тем тестів для предмету."""
    try:
        mongo_instance = mongo_url(algeo_name)
        collection_names = mongo_instance.db.list_collection_names()
        # Фільтруємо системні та непотрібні колекції
        filtered_collections = [name for name in collection_names if name not in ['images', 'user_results', 'system.indexes']]
        # print(filtered_collections)
        return jsonify(filtered_collections)
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Error fetching test list for {algeo_name}: {e}")
        return jsonify({'error': 'An internal error occurred'}), 500


@battles.route('/api/battles/<string:algeo_name>/<string:collection_name>')
def get_full_test(algeo_name, collection_name):
    """Повертає всі питання для обраної теми тесту."""
    try:
        mongo_instance = mongo_url(algeo_name)
        collection = mongo_instance.db[collection_name]
        
        # Знаходимо всі документи в колекції та сортуємо їх
        # Припускаємо, що сортування потрібне за 'question_number'
        test_data = list(collection.find().sort('question_number', 1))

        if not test_data:
            return jsonify({'error': 'Test collection not found or is empty'}), 404

        # Конвертуємо ObjectId та повертаємо результат
        return jsonify(mongo_to_json(test_data))

    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Error fetching test collection {collection_name} for {algeo_name}: {e}")
        return jsonify({'error': 'An internal error occurred'}), 500


@battles.route('/api/image/<string:algeo_name>/<string:image_id>')
def get_image_data(algeo_name, image_id):
    """Повертає дані зображення у форматі Base64."""
    try:
        mongo_instance = mongo_url(algeo_name)
        
        if not ObjectId.is_valid(image_id):
            return jsonify({'error': 'Invalid image ID format'}), 400

        image_doc = mongo_instance.db.images.find_one({'_id': ObjectId(image_id)})

        if not image_doc or 'data' not in image_doc:
            return jsonify({'error': 'Image not found'}), 404

        image_binary = image_doc.get('data')
        content_type = image_doc.get('content_type', 'image/jpeg')
        
        base64_image = base64.b64encode(image_binary).decode('utf-8')
        
        return jsonify({
            'imageData': base64_image,
            'contentType': content_type
        })

    except Exception as e:
        logger.error(f"Error fetching image {image_id} for {algeo_name}: {e}")
        return jsonify({'error': 'An internal error occurred'}), 500