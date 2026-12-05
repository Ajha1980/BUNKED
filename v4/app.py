from flask import Flask, render_template, jsonify
import os
app = Flask(__name__, static_folder="static", template_folder="templates")

@app.get("/")
def home():
    response = app.make_response(render_template("index.html"))
    response.headers["Cache-Control"] = "no-store"
    return response

@app.get("/health")
def health():
    return jsonify({"status":"ok","version":"4.0.0","features":["interactive-calendar","attendance-heatmap","smart-analytics","achievements-xp","mobile-command-center"],"storage":"browser-local","security":"scheduled-for-v5"})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)), debug=False)
