import json
from flask import Flask, send_from_directory, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
@app.route('/', methods=['POST', 'GET'])
def home():
    return send_from_directory('static', 'index.html')

@app.route('/<path:filename>', methods=['POST', 'GET'])
def serve_static(filename):
    return send_from_directory('static', filename)

@app.route("/userinfo.json", methods=["POST"])
def postME():
   data = request.get_json()
   with open("userinfo.json", "w") as file:
       json.dump(data, file)
   return data

@app.route("/userinfo.json", methods=["GET"])
def loadME():
    with open("userinfo.json", "r") as file:
        data = json.load(file)
    return data



if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)