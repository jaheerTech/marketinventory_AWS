from flask import Flask, request, jsonify, send_from_directory
import json
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='.')
CORS(app)  # allow all origins for simplicity

# Serve page2.html and other static files
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path == "":
        return send_from_directory('.', 'page2.html')
    return send_from_directory('.', path)

@app.route('/update_data', methods=['POST'])
def update_data():
    try:
        new_item = request.get_json()

        # Load existing data.json
        if os.path.exists('data.json'):
            with open('data.json', 'r') as f:
                data = json.load(f)
        else:
            data = []

        # Check if item already exists (by name + category)
        existing_index = next(
            (i for i, item in enumerate(data)
             if item['name'] == new_item['name'] and item['category'] == new_item['category']),
            None
        )

        if existing_index is not None:
            # Update existing item
            data[existing_index].update(new_item)
        else:
            # Append new item
            data.append(new_item)

        # Save back to file
        with open('data.json', 'w') as f:
            json.dump(data, f, indent=4)

        return jsonify({'message': 'Data updated successfully!', 'item': new_item})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

import os

port = int(os.environ.get('PORT', 5000))
if __name__ == '__main__':
    app.run(host='0.0.0.0', debug=True, port=port)