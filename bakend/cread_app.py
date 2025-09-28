# Налаштування для gevent
import gevent.monkey
gevent.monkey.patch_all()

from flask import Flask, session
from flask_login import LoginManager
from flask_socketio import SocketIO
from flask_cors import CORS
from config import Config

# 1. Створюємо єдиний екземпляр додатку
app = Flask(__name__, template_folder='templates')

# 2. Застосовуємо до нього CORS
CORS(app)

# Налаштування Redis
app.config.from_object(Config)

# Налаштування Socket.IO
socketio_config = {
    'cors_allowed_origins': [
        "https://mash.pp.ua",
        "http://mash.pp.ua",
        "https://mash100-292a040b0421.herokuapp.com",
        "http://localhost:5000",
        "http://127.0.0.1:5000",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    'async_mode': 'gevent',
    'ping_timeout': 10,
    'ping_interval': 30,
    'logger': True,
    'engineio_logger': True,
    'async_handlers': True
}

# Додаємо message_queue тільки якщо Redis доступний
socketio = SocketIO(app, **socketio_config)
import os
from flask_pymongo import PyMongo


# Дозволяємо кирилицю в JSON-відповідях
app.config['JSON_AS_ASCII'] = False

import logging
from logging.handlers import RotatingFileHandler

formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(module)s - %(message)s')

# Налаштування ротації файлів логів
file_handler = RotatingFileHandler('app.log', maxBytes=1024*1024*10, backupCount=5, encoding='utf-8')
file_handler.setFormatter(formatter)
file_handler.setLevel(logging.INFO)

# Налаштування консолі логування
console_handler = logging.StreamHandler()
console_handler.setFormatter(formatter)
console_handler.setLevel(logging.INFO)

# Отримання кореневого логера
logger = logging.getLogger()
logger.setLevel(logging.INFO)
logger.addHandler(file_handler)
logger.addHandler(console_handler)

# Flask-Security configuration
app.config['SECURITY_REGISTERABLE'] = False
app.config['SECURITY_SEND_REGISTER_EMAIL'] = False
app.config['SECURITY_POST_LOGIN_VIEW'] = '/'
app.config['SECURITY_POST_LOGOUT_VIEW'] = '/'
app.config['SECURITY_CHANGEABLE'] = True
app.config['WTF_CSRF_ENABLED'] = True
app.config['SECURITY_CSRF_PROTECT_MECHANISMS'] = ['session']
app.config['WTF_CSRF_CHECK_DEFAULT'] = False




app.config['CKEDITOR_SERVE_LOCAL'] = True
app.config['CKEDITOR_HEIGHT'] = 50
app.config['CKEDITOR_PKG_TYPE'] = 'full'
app.config['CKEDITOR_LANGUAGE'] = 'uk'
app.config['CKEDITOR_ENABLE_CODESNIPPET'] = True
app.config['CKEDITOR_EXTRA_PLUGINS'] = ['image2', 'uploadimage', 'uploadwidget', 'widget', 'lineutils', 'clipboard', 'dialog', 'dialogui']
# Ініціалізація MongoDB

# Ініціалізація MongoDB через окремий модуль
from mongo_config import init_mongo_connections
init_mongo_connections(app)

# Імпортуємо маршрути (views) в кінці файлу, щоб уникнути циклічних залежностей.
# Це реєструє всі маршрути, визначені у файлі app.py.
# Реєструємо Blueprints
from tests.tests import battles as battles_blueprint
app.register_blueprint(battles_blueprint)

import app as routes
