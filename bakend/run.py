# Цей файл є точкою входу для запуску вашого застосунку.

from cread_app import app, socketio

if __name__ == '__main__':
    # Використовуйте socketio.run() для запуску сервера з підтримкою WebSockets
    # host='0.0.0.0' робить сервер доступним ззовні
    socketio.run(app, host='0.0.0.0', port=5000, debug=True, use_reloader=True)
    print('Server started on port 5000')
