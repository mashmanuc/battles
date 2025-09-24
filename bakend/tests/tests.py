# Сторонні бібліотеки
from bson import ObjectId
from flask import Blueprint, jsonify
import logging

# Локальні модулі
from cread_app import mongo_url

tests = Blueprint('tests', __name__)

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


@tests.route('/api/tests/<string:algeo_name>')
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


@tests.route('/api/tests/<string:algeo_name>/<string:collection_name>')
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