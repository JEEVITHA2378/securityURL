import sqlite3
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'database.db')

def get_db_connection():
    """Create and return a database connection."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize the database and create tables if they don't exist."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS url_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT,
            url TEXT NOT NULL,
            result TEXT NOT NULL,
            risk_score INTEGER NOT NULL,
            timestamp TEXT NOT NULL
        )
    ''')
    # Check if user_id column exists, if not add it (for existing databases)
    cursor.execute("PRAGMA table_info(url_logs)")
    columns = [column[1] for column in cursor.fetchall()]
    if 'user_id' not in columns:
        cursor.execute("ALTER TABLE url_logs ADD COLUMN user_id TEXT")
        
    conn.commit()
    conn.close()

def log_analysis(url, result, risk_score, user_id=None):
    """Insert a new analysis record into the database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
    cursor.execute('''
        INSERT INTO url_logs (url, result, risk_score, timestamp, user_id)
        VALUES (?, ?, ?, ?, ?)
    ''', (url, result, risk_score, timestamp, user_id))
    conn.commit()
    conn.close()

def get_all_logs(user_id=None):
    """Fetch analysis logs for a specific user from the database."""
    conn = get_db_connection()
    if user_id:
        logs = conn.execute('SELECT * FROM url_logs WHERE user_id = ? ORDER BY id DESC', (user_id,)).fetchall()
    else:
        logs = conn.execute('SELECT * FROM url_logs ORDER BY id DESC').fetchall()
    conn.close()
    return [dict(log) for log in logs]

def delete_log(log_id):
    """Delete a specific analysis log from the database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM url_logs WHERE id = ?', (log_id,))
    conn.commit()
    rows_affected = cursor.rowcount
    conn.close()
    return rows_affected > 0
