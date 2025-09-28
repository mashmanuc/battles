# 🚀 Гід по деплою Math Battles

## 📋 Огляд
Math Battles - це інтерактивний застосунок для математичних змагань між командами з підтримкою зображень, множинного вибору та реального часу.

## 🔧 Структура проекту
```
mash_play/
├── bakend/
│   └── tests/
│       └── tests.py          # Blueprint "battles"
└── frontend/
    ├── src/
    └── package.json
```

## 🎯 Крок 1: Інтеграція Backend (Blueprint)

### 1.1 Копіювання файлів
Скопіюйте файл `bakend/tests/tests.py` до вашого існуючого Flask проекту:

```
your_heroku_project/
├── battles/                  # <- Нова папка
│   └── battles.py           # <- Перейменований tests.py
├── app.py                   # Ваш основний файл
└── requirements.txt
```

### 1.2 Перейменування Blueprint
У файлі `battles.py` змініть:
```python
# Було
tests = Blueprint('tests', __name__)

# Стало
battles = Blueprint('battles', __name__)
```

### 1.3 Реєстрація Blueprint
У вашому основному Flask файлі додайте:
```python
from battles.battles import battles as battles_blueprint
app.register_blueprint(battles_blueprint)
```

### 1.4 API Endpoints
Після інтеграції у вас будуть доступні:

- `GET /api/battles/{subject}` - список тем
- `GET /api/battles/{subject}/{theme}` - завдання теми  
- `GET /api/image/{subject}/{image_id}` - зображення

**Приклади:**
- `https://mash100-292a040b0421.herokuapp.com/api/battles/g8`
- `https://mash100-292a040b0421.herokuapp.com/api/battles/g8/Функції`

## 🌐 Крок 2: Деплой Frontend

### Варіант А: Netlify (Рекомендовано)

1. **Білд проекту:**
```bash
cd frontend
npm install
npm run build
```

2. **Деплой на Netlify:**
   - Зайдіть на [netlify.com](https://netlify.com)
   - Перетягніть папку `dist/` на сторінку
   - Отримаєте URL: `https://your-app-name.netlify.app`

3. **Налаштування CORS:**
У вашому Flask додайте новий домен:
```python
CORS(app, origins=[
    "https://mash.pp.ua",
    "http://mash.pp.ua", 
    "https://mash100-292a040b0421.herokuapp.com",
    "https://your-app-name.netlify.app"  # <- Новий домен
])
```

### Варіант Б: Через Flask (все в одному)

1. **Копіювання білду:**
```bash
# Після npm run build
cp -r frontend/dist/* your_heroku_project/static/
```

2. **Додавання маршрутів у Flask:**
```python
from flask import send_from_directory

@app.route('/')
def serve_frontend():
    return send_from_directory('static', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if path.startswith('api/'):
        return "API endpoint not found", 404
    try:
        return send_from_directory('static', path)
    except:
        return send_from_directory('static', 'index.html')
```

## ⚙️ Крок 3: Налаштування

### 3.1 Оновлення API URL
У файлі `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'https://mash100-292a040b0421.herokuapp.com/api';
```

### 3.2 Перевірка MongoDB з'єднань
Переконайтеся, що у вашому проекті є всі необхідні MongoDB підключення:
- `mongo_m4`, `mongo_m5`, `mongo_m6`
- `mongo_a7`, `mongo_a8`, `mongo_a9`  
- `mongo_g7`, `mongo_g8`, `mongo_g9`

## 🧪 Крок 4: Тестування

### 4.1 Локальне тестування
```bash
# Backend
python app.py

# Frontend (окремо)
cd frontend
npm run dev
```

### 4.2 Production тестування
1. Відкрийте `https://your-app-name.netlify.app`
2. Перевірте консоль браузера (F12)
3. Протестуйте:
   - Вибір предмету
   - Завантаження тем
   - Запуск гри
   - Відображення зображень

## 🔍 Troubleshooting

### Помилки CORS
```
Access to fetch at 'https://...' from origin 'https://...' has been blocked by CORS policy
```
**Рішення:** Додайте домен фронтенду до CORS налаштувань Flask

### 404 на API endpoints
```
GET /api/battles/g8 404 (Not Found)
```
**Рішення:** Перевірте реєстрацію Blueprint у Flask

### Зображення не завантажуються
**Рішення:** Перевірте наявність колекції `images` у MongoDB

## 📊 Моніторинг

### Heroku Logs
```bash
heroku logs --tail -a mash100-292a040b0421
```

### Netlify Deploy Logs
Доступні в панелі Netlify → Site → Deploys

## 🎯 Готові URL для тестування

**API Endpoints:**
- Теми: `https://mash100-292a040b0421.herokuapp.com/api/battles/g8`
- Тест: `https://mash100-292a040b0421.herokuapp.com/api/battles/g8/Функції`

**Frontend:**
- Netlify: `https://your-app-name.netlify.app`
- Heroku: `https://mash100-292a040b0421.herokuapp.com`

---

## 🎉 Готово!

Після виконання всіх кроків у вас буде повністю функціональний Math Battles застосунок, доступний онлайн для використання в класі або на змаганнях!
