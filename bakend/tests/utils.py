from mongo_config import mongo_url, mongo_instances
from bson import ObjectId
from datetime import datetime


def get_images_by_id(image_id, algeo_name):
    mongo_instance = mongo_url(algeo_name)
    if ObjectId.is_valid(image_id):
        image_id = ObjectId(image_id)
    else:
        return []
    image_data = mongo_instance.db['images'].find_one({'_id': image_id})
    if image_data:
        return image_data.get('images', [])
    else:
        return []

def check_user_task_exists(algeo_name, collection_tema, user_name, question_number):
    mongo_instance = mongo_url(algeo_name)
    collection_name = "user_results"
    sanitized_collection_name = collection_name.replace('\n', '')
    collection = mongo_instance.db[sanitized_collection_name]
    query = {
        'user_name': user_name,
        'collection_name': collection_tema,
        'question_number': int(question_number)
    }
    result = collection.find_one(query)
    return bool(result)

def get_test_completion_status(user_name, algeo_name, collection_name):
    return mongo_instances['users'].db['test_completion'].find_one({
        'user_name': user_name,
        'algeo_name': algeo_name,
        'collection_name': collection_name
    })

def set_test_completion_status(user_name, algeo_name, collection_name, status):
    mongo_instances['users'].db['test_completion'].update_one(
        {
            'user_name': user_name,
            'algeo_name': algeo_name,
            'collection_name': collection_name
        },
        {'$set': {'status': status}},
        upsert=True
    )


def calculate_12_point_score(correct_answers, total_questions):
    percentage = (correct_answers / total_questions) * 100
    if percentage == 100:
        return 12
    elif percentage >= 94:
        return 11
    elif percentage >= 87:
        return 10
    elif percentage >= 80:
        return 9
    elif percentage >= 74:
        return 8
    elif percentage >= 65:
        return 7
    elif percentage >= 60:
        return 6
    elif percentage >= 50:
        return 5
    elif percentage >= 40:
        return 4
    elif percentage >= 30:
        return 3
    elif percentage >= 20:
        return 2
    else:
        return 1

def update_overall_test_result(user_name, collection_name, total_questions, score_12):
    overall_result = mongo_instances['users'].db['overall_test_results'].find_one({
        'user_name': user_name,
        'collection_name': collection_name
    })

    if overall_result:
        mongo_instances['users'].db['overall_test_results'].update_one(
            {'_id': ObjectId(overall_result['_id'])},
            {'$set': {
                'total_questions': total_questions,
                'score_12': score_12,
                'updated_at': datetime.utcnow()
            }}
        )
    else:
        mongo_instances['users'].db['overall_test_results'].insert_one({
            'user_name': user_name,
            'collection_name': collection_name,
            'total_questions': total_questions,
            'score_12': score_12,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        })