from pathlib import Path
from flask import Flask, send_from_directory, jsonify, abort
from blueprints.characters import characters_bp

DIST = Path(__file__).resolve().parent.parent / 'frontend' / 'dist' / 'dragon-ball' / 'browser'

def create_app():
    app = Flask(__name__, static_folder=None)
    app.register_blueprint(characters_bp)

    @app.get('/api/health')
    def health():
        return jsonify(status='ok')

    @app.get('/')
    @app.get('/<path:path>')
    def frontend(path=''):
        if path.startswith('api/'):
            abort(404)
        if not DIST.joinpath('index.html').is_file():
            return 'Compila Angular con npm run build primero.', 503
        if path:
            if DIST.joinpath(path).is_file():
                response = send_from_directory(DIST, path)
                if path == 'sw.js':
                    response.headers['Cache-Control'] = 'no-cache'
                return response
            if '.' in Path(path).name:
                abort(404)
        return send_from_directory(DIST, 'index.html')
    return app

app = create_app()
if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=False)
