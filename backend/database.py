
import sqlite3
from pathlib import Path

# Location of the SQLite database
DB_PATH = (
    Path(__file__).resolve().parent.parent
    / "database"
    / "analyses.db"
)


# Create the database and table
def init_db():

    DB_PATH.parent.mkdir(parents=True, exist_ok=True)

    with sqlite3.connect(DB_PATH) as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS analyses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                image_filename TEXT NOT NULL,
                crop TEXT NOT NULL,
                disease TEXT NOT NULL,
                confidence REAL NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)


# Save an AI analysis result
def save_analysis(image_filename, crop, disease, confidence):

    with sqlite3.connect(DB_PATH) as connection:

        connection.execute("""
            INSERT INTO analyses
            (image_filename, crop, disease, confidence)
            VALUES (?, ?, ?, ?)
        """, (image_filename, crop, disease, confidence))
