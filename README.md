# Kural Companion v2 – Flask + SQLite + ML

Emotion-based Thirukural website (Tamil / English) with real registration/login (SQLite)
and an ML chatbot that understands English, Tanglish and Tamil.

## Run (Windows / Mac / Linux)
```
pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000 in the browser. First run trains the model automatically (a few seconds).
Stop the server with Ctrl+C.

(Optional) retrain manually after editing the dataset: `python train_model.py`

## Files
| File | Purpose |
|---|---|
| app.py | Flask backend: register, login, logout, mood history, chat (ML) APIs, SQLite database |
| train_model.py | Trains the emotion classifier from data/emotions.csv |
| data/emotions.csv | Training sentences (12 emotions, English + Tanglish + Tamil) |
| static/index.html, style.css | Pages and design |
| static/kurals.js | Thirukural data and meanings (add more here) |
| static/app.js | Frontend logic, calls the backend with fetch() |
| kural.db | SQLite database (created automatically) |

## How the chatbot works (for viva)
1. Text is converted to TF-IDF vectors of character n-grams (2-5 letters), so spelling variations
   in Tanglish ("kobam", "kovam", "kovama") and Tamil script are handled.
2. A Logistic Regression classifier predicts one of 12 emotions with a probability.
3. If probability < 0.30 the bot says it did not understand; otherwise it shows a kural for that emotion.
4. Cross-validation accuracy on the current small dataset is about 70%. Adding more sentences
   to data/emotions.csv and retraining is the easiest way to improve it.

## Security notes
- Passwords are hashed (werkzeug PBKDF2), never stored as plain text.
- Login uses a signed session cookie. The secret key is generated into `.secret_key`.
- For public deployment use a production server (gunicorn), HTTPS, and a persistent database.
- Please verify kural numbers and text against an official edition before final submission.
