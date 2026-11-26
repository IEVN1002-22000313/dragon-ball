from flask import Blueprint, jsonify
import requests

characters_bp = Blueprint('characters', __name__, url_prefix='/api')
BASE = 'https://dragonball-api.com/api/characters'

def fetch(url, params=None):
    response = requests.get(url, params=params, timeout=(5, 20))
    response.raise_for_status()
    return response.json()

@characters_bp.get('/characters')
def characters():
    # No hay arreglos fijos: se recorre cada página de la API externa.
    try:
        page = 1
        items = []
        while True:
            data = fetch(BASE, {'page': page, 'limit': 20})
            items.extend(data['items'])
            if not data['links']['next']:
                break
            page += 1
            if page > 500:
                raise ValueError('Paginación inesperada')
        return jsonify(items)
    except (requests.RequestException, ValueError, KeyError, TypeError):
        return jsonify(error='No se pudo consultar Dragon Ball API'), 502

@characters_bp.get('/characters/<int:character_id>')
def detail(character_id):
    try:
        return jsonify(fetch(f'{BASE}/{character_id}'))
    except requests.HTTPError as exc:
        if exc.response is not None and exc.response.status_code == 404:
            return jsonify(error='Personaje no encontrado'), 404
        return jsonify(error='Error de API externa'), 502
    except (requests.RequestException, ValueError):
        return jsonify(error='No se pudo consultar Dragon Ball API'), 502
