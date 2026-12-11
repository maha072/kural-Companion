"""Kural Companion backend: Flask + SQLite + ML emotion model.

Run:  python app.py      then open http://127.0.0.1:5000
"""
import os
import re
import secrets
import sqlite3

import joblib
from flask import Flask, g, jsonify, request, send_from_directory, session
from werkzeug.security import check_password_hash, generate_password_hash

import train_model

BASE = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE, "kural.db")
SECRET_FILE = os.path.join(BASE, ".secret_key")
CONFIDENCE_THRESHOLD = 0.30

app = Flask(__name__, static_folder="static", static_url_path="")


def _load_secret():
    if os.environ.get("SECRET_KEY"):          # set this on the hosting site
        return os.environ["SECRET_KEY"]
    if os.path.exists(SECRET_FILE):
        with open(SECRET_FILE) as f:
            return f.read().strip()
    key = secrets.token_hex(32)
    with open(SECRET_FILE, "w") as f:
        f.write(key)
    return key


app.secret_key = _load_secret()
app.config.update(SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax")


# ---------------------------------------------------------------- database
def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(_exc):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    db = sqlite3.connect(DB_PATH)
    db.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            lang TEXT NOT NULL DEFAULT 'en'
        );
        CREATE TABLE IF NOT EXISTS moods (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id),
            emotion TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
        );
        """
    )
    db.commit()
    db.close()


# ---------------------------------------------------------------- ML model
_model = None


def get_model():
    """Load the trained model; (re)train automatically if it is missing or
    was built with an incompatible scikit-learn version."""
    global _model
    if _model is None:
        try:
            _model = joblib.load(train_model.MODEL)
        except Exception:
            print("Training emotion model (first run)...")
            _model = train_model.train(verbose=False)
    return _model


def predict_emotion(text):
    model = get_model()
    probs = model.predict_proba([text.lower()])[0]
    best = probs.argmax()
    return model.classes_[best], float(probs[best])


# ---------------------------------------------------------------- helpers
def current_user():
    uid = session.get("uid")
    if not uid:
        return None
    return get_db().execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()


def user_json(u):
    rows = get_db().execute(
        "SELECT emotion, created_at FROM moods WHERE user_id = ? "
        "ORDER BY id DESC LIMIT 30", (u["id"],)).fetchall()
    return {
        "name": u["name"], "email": u["email"], "lang": u["lang"],
        "history": [{"id": r["emotion"], "ts": r["created_at"]} for r in rows],
    }


def error(msg_key, status=400):
    return jsonify({"error": msg_key}), status


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


# ---------------------------------------------------------------- routes
@app.route("/")
def index():
    return send_from_directory(app.static_folder, "index.html")


@app.post("/api/register")
def register():
    d = request.get_json(silent=True) or {}
    name = str(d.get("name", "")).strip()[:40]
    email = str(d.get("email", "")).strip().lower()
    pw = str(d.get("password", ""))
    lang = d.get("lang") if d.get("lang") in ("en", "ta") else "en"
    if not name or not EMAIL_RE.match(email) or not pw:
        return error("errFill")
    if len(pw) < 6:
        return error("errShort")
    db = get_db()
    try:
        cur = db.execute(
            "INSERT INTO users (name, email, password_hash, lang) VALUES (?,?,?,?)",
            (name, email, generate_password_hash(pw), lang))
        db.commit()
    except sqlite3.IntegrityError:
        return error("errExists", 409)
    session.clear()
    session["uid"] = cur.lastrowid
    return jsonify(user_json(current_user()))


@app.post("/api/login")
def login():
    d = request.get_json(silent=True) or {}
    email = str(d.get("email", "")).strip().lower()
    pw = str(d.get("password", ""))
    u = get_db().execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not u or not check_password_hash(u["password_hash"], pw):
        return error("errBad", 401)
    session.clear()
    session["uid"] = u["id"]
    return jsonify(user_json(u))


@app.post("/api/logout")
def logout():
    session.clear()
    return jsonify({"ok": True})


@app.get("/api/me")
def me():
    u = current_user()
    if not u:
        return error("unauthorized", 401)
    return jsonify(user_json(u))


@app.post("/api/lang")
def set_lang():
    u = current_user()
    if not u:
        return error("unauthorized", 401)
    lang = (request.get_json(silent=True) or {}).get("lang")
    if lang not in ("en", "ta"):
        return error("bad_lang")
    db = get_db()
    db.execute("UPDATE users SET lang = ? WHERE id = ?", (lang, u["id"]))
    db.commit()
    return jsonify({"ok": True})


@app.post("/api/mood")
def save_mood():
    """Used when the user taps an emotion card."""
    u = current_user()
    if not u:
        return error("unauthorized", 401)
    emotion = (request.get_json(silent=True) or {}).get("emotion")
    if emotion not in get_model().classes_:
        return error("bad_emotion")
    db = get_db()
    db.execute("INSERT INTO moods (user_id, emotion) VALUES (?, ?)", (u["id"], emotion))
    db.commit()
    return jsonify(user_json(u))


@app.post("/api/chat")
def chat():
    u = current_user()
    if not u:
        return error("unauthorized", 401)
    text = str((request.get_json(silent=True) or {}).get("message", "")).strip()[:200]
    if not text:
        return error("errFill")
    emotion, conf = predict_emotion(text)
    if conf < CONFIDENCE_THRESHOLD:
        return jsonify({"emotion": None, "confidence": round(conf, 2)})
    db = get_db()
    db.execute("INSERT INTO moods (user_id, emotion) VALUES (?, ?)", (u["id"], emotion))
    db.commit()
    return jsonify({"emotion": emotion, "confidence": round(conf, 2),
                    "history": user_json(u)["history"]})


init_db()
get_model()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
