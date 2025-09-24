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
        "http://127.0.0.1:5000"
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

mongo_users = PyMongo(app, uri=app.config['MONGO_URI_USERS'])
mongo_news = PyMongo(app, uri=app.config['MONGO_URI_NEWS'])

mongo_atten = PyMongo(app, uri=app.config['MONGO_URI_USERS_ATTEN'])
# mongo_psy = PyMongo(app, uri=app.config['MONGO_URI_PSY'])
# mongo_ps = PyMongo(app, uri=app.config['MONGO_URI_PS'])


my_psych=PyMongo(app, uri=app.config['MONGO_MY_PSYCH'])
mongo_m4 = PyMongo(app, uri=app.config['MONGO_URI_M4'])
mongo_m5 = PyMongo(app, uri=app.config['MONGO_URI_M5'])
mongo_m6 = PyMongo(app, uri=app.config['MONGO_URI_M6'])

mongo_a7 = PyMongo(app, uri=app.config['MONGO_URI_A7'])
mongo_a8 = PyMongo(app, uri=app.config['MONGO_URI_A8'])
mongo_a9 = PyMongo(app, uri=app.config['MONGO_URI_A9'])
mongo_a10 = PyMongo(app, uri=app.config['MONGO_URI_A10'])
mongo_a11 = PyMongo(app, uri=app.config['MONGO_URI_A11'])

mongo_g7 = PyMongo(app, uri=app.config['MONGO_URI_G7'])
mongo_g8 = PyMongo(app, uri=app.config['MONGO_URI_G8'])
mongo_g9 = PyMongo(app, uri=app.config['MONGO_URI_G9'])
mongo_g10 = PyMongo(app, uri=app.config['MONGO_URI_G10'])
mongo_g11 = PyMongo(app, uri=app.config['MONGO_URI_G11'])



def mongo_url(klass):
    if klass == 'g9':
        mongo = mongo_g9
    elif klass == 'g11':
        mongo = mongo_g11
    elif klass == 'g10':
        mongo = mongo_g10
    elif klass == 'a10':
        mongo = mongo_a10
    elif klass == 'a11':
        mongo = mongo_a11
    elif klass == 'a9':
        mongo = mongo_a9
    elif klass == 'a8':
        mongo = mongo_a8
    elif klass == 'g8':
        mongo = mongo_g8
    elif klass == 'a7':
        mongo = mongo_a7
    elif klass == 'g7':
        mongo = mongo_g7
    elif klass == 'm4':
        mongo = mongo_m4
    elif klass == 'm5':
        mongo = mongo_m5
    elif klass == 'm6':
        mongo = mongo_m6
    elif klass == 'users':
        mongo = mongo_users
    else:
        raise ValueError(f"Invalid klass value: {klass}")
    return mongo

# Імпортуємо маршрути (views) в кінці файлу, щоб уникнути циклічних залежностей.
# Це реєструє всі маршрути, визначені у файлі app.py.
# Реєструємо Blueprints
from tests.tests import tests as tests_blueprint
app.register_blueprint(tests_blueprint)

import app as routes
