"""
MongoDB конфігурація та утиліти для уникнення циклічних імпортів
"""
from flask_pymongo import PyMongo
from flask import current_app

# Глобальні змінні для MongoDB з'єднань
mongo_instances = {}

def init_mongo_connections(app):
    """Ініціалізація всіх MongoDB з'єднань"""
    global mongo_instances
    
    mongo_instances['users'] = PyMongo(app, uri=app.config['MONGO_URI_USERS'])
    mongo_instances['news'] = PyMongo(app, uri=app.config['MONGO_URI_NEWS'])
    mongo_instances['atten'] = PyMongo(app, uri=app.config['MONGO_URI_USERS_ATTEN'])
    mongo_instances['my_psych'] = PyMongo(app, uri=app.config['MONGO_MY_PSYCH'])
    
    # Математичні предмети
    mongo_instances['m4'] = PyMongo(app, uri=app.config['MONGO_URI_M4'])
    mongo_instances['m5'] = PyMongo(app, uri=app.config['MONGO_URI_M5'])
    mongo_instances['m6'] = PyMongo(app, uri=app.config['MONGO_URI_M6'])
    
    # Алгебра
    mongo_instances['a7'] = PyMongo(app, uri=app.config['MONGO_URI_A7'])
    mongo_instances['a8'] = PyMongo(app, uri=app.config['MONGO_URI_A8'])
    mongo_instances['a9'] = PyMongo(app, uri=app.config['MONGO_URI_A9'])
    mongo_instances['a10'] = PyMongo(app, uri=app.config['MONGO_URI_A10'])
    mongo_instances['a11'] = PyMongo(app, uri=app.config['MONGO_URI_A11'])
    
    # Геометрія
    mongo_instances['g7'] = PyMongo(app, uri=app.config['MONGO_URI_G7'])
    mongo_instances['g8'] = PyMongo(app, uri=app.config['MONGO_URI_G8'])
    mongo_instances['g9'] = PyMongo(app, uri=app.config['MONGO_URI_G9'])
    mongo_instances['g10'] = PyMongo(app, uri=app.config['MONGO_URI_G10'])
    mongo_instances['g11'] = PyMongo(app, uri=app.config['MONGO_URI_G11'])

def mongo_url(klass):
    """Отримати MongoDB інстанс для вказаного класу"""
    global mongo_instances
    
    if klass in mongo_instances:
        return mongo_instances[klass]
    else:
        raise ValueError(f"Invalid klass value: {klass}")
