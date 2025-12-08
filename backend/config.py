# backend/config.py
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent  # ...\RNR-Webstore\backend
DB_PATH = BASE_DIR / "instance" / "site.db"  # ...\backend\instance\site.db

class Config:
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{DB_PATH}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
