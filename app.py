from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    
    # Dummy AI logic (replace with real ML model later)
    stress = int(data["stress"])
    sleep = int(data["sleep"])
    study = int(data["study"])

    burnout_score = min(100, stress * 10 - sleep * 3 + 20)
    predicted_cgpa = round(6 + study * 0.3 - stress * 0.1, 2)

    return jsonify({
        "burnout": burnout_score,
        "cgpa": predicted_cgpa
    })

if __name__ == "__main__":
    app.run(debug=True)