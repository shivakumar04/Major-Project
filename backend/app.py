from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import torch
import torch.nn as nn
from torchvision import models, transforms
from transformers import pipeline as hf_pipeline
from PIL import Image
import numpy as np
import math
import re
import os
import requests
import io
from urllib.parse import urlparse
from collections import Counter

app = Flask(__name__)
CORS(app)

# ==========================================
# CONFIGURATION - Update these paths
# ==========================================
TEXT_MODEL_DIR = "scamshield-message-model-v2"
URL_MODEL_FILE = "rf_winner_v2.joblib"
VISION_MODEL_FILE = "scamshield-vision-model-v2.pth"

# Fusion weights from the paper
W_TEXT   = 0.50
W_URL    = 0.20
W_VISION = 0.30

# ==========================================
# MODEL LOADING
# ==========================================
print("Loading models...")

# 1. Text Model (RoBERTa)
text_classifier = None
try:
    device = 0 if torch.cuda.is_available() else -1
    text_classifier = hf_pipeline(
        "text-classification",
        model=TEXT_MODEL_DIR,
        tokenizer=TEXT_MODEL_DIR,
        device=device,
        truncation=True,
        max_length=512
    )
    print("✅ Text model loaded.")
except Exception as e:
    print(f"⚠️ Text model failed to load: {e}")

# 2. URL Model (Random Forest)
url_model = None
try:
    url_model = joblib.load(URL_MODEL_FILE)
    print("✅ URL model loaded.")
except Exception as e:
    print(f"⚠️ URL model failed to load: {e}")

# 3. Vision Model (MobileNetV2 - PyTorch)
vision_model = None
vision_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

try:
    vision_model = models.mobilenet_v2(weights=None)
    vision_model.classifier[1] = nn.Linear(vision_model.last_channel, 2)
    vision_model.load_state_dict(torch.load(VISION_MODEL_FILE, map_location='cpu'))
    vision_model.eval()
    print("✅ Vision model loaded.")
except Exception as e:
    print(f"⚠️ Vision model failed to load: {e}")

# ==========================================
# FEATURE EXTRACTION
# ==========================================

def get_entropy(string):
    if not string:
        return 0
    prob = [float(string.count(c)) / len(string) for c in dict.fromkeys(list(string))]
    return -sum([p * math.log(p) / math.log(2.0) for p in prob])

def get_url_features(url):
    if not url or not isinstance(url, str):
        return [0, 0, 0, 0, 0]
    try:
        parsed = urlparse(url.lower())
        hostname = parsed.netloc
    except:
        hostname = url
    prefix  = 1 if '-' in hostname else 0
    dots    = hostname.count('.')
    entropy = get_entropy(hostname)
    have_ip = 1 if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url) else 0
    tiny    = 1 if len(url) < 25 else 0
    return [prefix, dots, entropy, have_ip, tiny]

def capture_screenshot_as_pil(url):
    """
    Attempts to capture a screenshot of the URL.
    Falls back to a placeholder image if Playwright/Selenium is not available.
    For full deployment, install playwright: pip install playwright && playwright install chromium
    """
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page()
            page.goto(url, timeout=10000)
            screenshot_bytes = page.screenshot()
            browser.close()
            return Image.open(io.BytesIO(screenshot_bytes)).convert("RGB")
    except Exception:
        # Return a blank gray image as placeholder
        return Image.new("RGB", (224, 224), color=(128, 128, 128))

# ==========================================
# PREDICTION HELPERS
# ==========================================

def predict_text(message):
    if not text_classifier:
        # Return neutral mock if model not loaded
        return {"score": 0.5, "label": "UNKNOWN", "loaded": False}
    try:
        result = text_classifier(message)[0]
        label = result["label"].upper()
        score = result["score"]
        # Normalize: score should be probability of being PHISHING
        if "PHISH" in label or label == "LABEL_1" or label == "1":
            phish_prob = score
        else:
            phish_prob = 1 - score
        return {"score": round(phish_prob, 4), "label": label, "loaded": True}
    except Exception as e:
        return {"score": 0.5, "label": "ERROR", "loaded": False, "error": str(e)}

def predict_url(url):
    if not url_model:
        return {"score": 0.5, "label": "UNKNOWN", "loaded": False}
    try:
        features = get_url_features(url)
        features_np = np.array(features).reshape(1, -1)
        proba = url_model.predict_proba(features_np)[0]
        # Class 0 = Phishing, Class 1 = Legit (based on training)
        # Adjust index based on url_model.classes_
        classes = list(url_model.classes_)
        if 0 in classes:
            phish_prob = proba[classes.index(0)]
        else:
            phish_prob = proba[0]
        return {"score": round(float(phish_prob), 4), "label": "PHISHING" if phish_prob > 0.5 else "SAFE", "loaded": True}
    except Exception as e:
        return {"score": 0.5, "label": "ERROR", "loaded": False, "error": str(e)}

def predict_vision(url):
    if not vision_model:
        return {"score": 0.5, "label": "UNKNOWN", "loaded": False}
    try:
        img = capture_screenshot_as_pil(url)
        tensor = vision_transform(img).unsqueeze(0)
        with torch.no_grad():
            output = vision_model(tensor)
            proba = torch.softmax(output, dim=1)[0]
        # Class 0 = safe/legit, Class 1 = phishing (based on ImageFolder order)
        phish_prob = float(proba[1])
        return {"score": round(phish_prob, 4), "label": "PHISHING" if phish_prob > 0.5 else "SAFE", "loaded": True}
    except Exception as e:
        return {"score": 0.5, "label": "ERROR", "loaded": False, "error": str(e)}

# ==========================================
# ROUTES
# ==========================================

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "models": {
            "text": text_classifier is not None,
            "url": url_model is not None,
            "vision": vision_model is not None
        }
    })

@app.route("/predict/text", methods=["POST"])
def predict_text_route():
    data = request.get_json()
    message = data.get("message", "")
    if not message:
        return jsonify({"error": "No message provided"}), 400
    result = predict_text(message)
    return jsonify(result)

@app.route("/predict/url", methods=["POST"])
def predict_url_route():
    data = request.get_json()
    url = data.get("url", "")
    if not url:
        return jsonify({"error": "No URL provided"}), 400
    result = predict_url(url)
    return jsonify(result)

@app.route("/predict/vision", methods=["POST"])
def predict_vision_route():
    data = request.get_json()
    url = data.get("url", "")
    if not url:
        return jsonify({"error": "No URL provided"}), 400
    result = predict_vision(url)
    return jsonify(result)

@app.route("/predict/fusion", methods=["POST"])
def predict_fusion():
    """
    Main endpoint: takes SMS message + URL, runs all 3 models, returns fusion result.
    """
    data = request.get_json()
    message = data.get("message", "")
    url = data.get("url", "")

    if not message and not url:
        return jsonify({"error": "Provide at least a message or URL"}), 400

    results = {}

    # Run available predictions
    if message:
        results["text"] = predict_text(message)
    else:
        results["text"] = {"score": 0.5, "label": "NOT_PROVIDED", "loaded": False}

    if url:
        results["url"] = predict_url(url)
        results["vision"] = predict_vision(url)
    else:
        results["url"]    = {"score": 0.5, "label": "NOT_PROVIDED", "loaded": False}
        results["vision"] = {"score": 0.5, "label": "NOT_PROVIDED", "loaded": False}

    # Weighted soft voting fusion
    p_text   = results["text"]["score"]
    p_url    = results["url"]["score"]
    p_vision = results["vision"]["score"]

    # Only use available modalities
    total_weight = 0
    fusion_score = 0
    if message:
        fusion_score += W_TEXT * p_text
        total_weight += W_TEXT
    if url:
        fusion_score += W_URL * p_url + W_VISION * p_vision
        total_weight += W_URL + W_VISION

    final_score = fusion_score / total_weight if total_weight > 0 else 0.5
    final_label = "PHISHING" if final_score > 0.5 else "SAFE"

    # Confidence level
    confidence = abs(final_score - 0.5) * 2  # 0 to 1
    if confidence > 0.7:
        confidence_label = "HIGH"
    elif confidence > 0.4:
        confidence_label = "MEDIUM"
    else:
        confidence_label = "LOW"
    print(f"Received message: {message[:30]}, url: {url}")
    print(f"TEXT result: {results['text']}")
    print(f"URL result: {results['url']}")
    print(f"VISION result: {results['vision']}")
    return jsonify({
        "final_score": round(final_score, 4),
        "final_label": final_label,
        "confidence": confidence_label,
        "confidence_score": round(confidence, 4),
        "streams": results,
        "weights": {"text": W_TEXT, "url": W_URL, "vision": W_VISION}
    })
    

if __name__ == "__main__":
    app.run(debug=True, port=5000)
