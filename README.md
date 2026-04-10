# Tri-VectorNet UI

## Folder Structure
```
tri-vectornet-ui/
├── backend/
│   ├── app.py              ← Flask API
│   ├── requirements.txt
│   ├── url_model_id8.pkl   ← PUT YOUR MODEL FILES HERE
│   ├── scamshield-message-model-v2/  ← PUT FOLDER HERE
│   └── scamshield-vision-model-v2.pth
└── frontend/
    └── src/
        └── App.jsx          ← React frontend
```

## Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
# Runs on http://localhost:5000
```

## Frontend Setup (new React project)
```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
# Replace src/App.jsx with the provided App.jsx
npm run dev
# Runs on http://localhost:5173
```

## Key Notes
- The URL model (url_model_id8.pkl) uses 3 features: Prefix, Dots, Entropy
- Vision model is PyTorch MobileNetV2 with 2 output classes (safe=0, phishing=1)
- Text model is loaded via HuggingFace pipeline from the scamshield-message-model-v2 folder
- All model files go in the backend/ folder
