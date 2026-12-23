"""
PhishGuard AI - SQLite Database Layer
Stores URL scan results, features, threat intelligence, and AI explanations.
Provides aggregation utilities for dashboard statistics and scan history.
"""

import os
import sqlite3
import json
from datetime import datetime

DB_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(DB_DIR, "phishguard.db")


def get_connection():
    """Create a connection with row factory enabled."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Initialize database tables and indexes automatically."""
    os.makedirs(DB_DIR, exist_ok=True)
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS scans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                scan_type TEXT NOT NULL DEFAULT 'url',
                url TEXT NOT NULL,
                normalized_url TEXT NOT NULL,
                classification TEXT NOT NULL,
                risk_score INTEGER NOT NULL,
                phishing_probability REAL NOT NULL,
                features_json TEXT NOT NULL,
                threat_intelligence_json TEXT,
                ai_explanation TEXT,
                recommendations TEXT,
                typosquatting_detected INTEGER NOT NULL DEFAULT 0,
                typosquatting_details TEXT,
                safe_recommendations TEXT,
                incident_response_started INTEGER NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        # Safe auto-migrations for existing databases
        cursor.execute("PRAGMA table_info(scans)")
        columns = {row["name"] for row in cursor.fetchall()}
        migrations = [
            ("scan_type", "ALTER TABLE scans ADD COLUMN scan_type TEXT NOT NULL DEFAULT 'url'"),
            ("typosquatting_detected", "ALTER TABLE scans ADD COLUMN typosquatting_detected INTEGER NOT NULL DEFAULT 0"),
            ("typosquatting_details", "ALTER TABLE scans ADD COLUMN typosquatting_details TEXT"),
            ("safe_recommendations", "ALTER TABLE scans ADD COLUMN safe_recommendations TEXT"),
            ("incident_response_started", "ALTER TABLE scans ADD COLUMN incident_response_started INTEGER NOT NULL DEFAULT 0"),
        ]
        for col_name, ddl in migrations:
            if col_name not in columns:
                cursor.execute(ddl)

        cursor.execute("CREATE INDEX IF NOT EXISTS idx_scans_created ON scans(created_at DESC)")
        cursor.execute("CREATE INDEX IF NOT EXISTS idx_scans_classification ON scans(classification)")
        cursor.execute("CREATE INDEX IF NOT EXISTS idx_scans_type ON scans(scan_type)")
        conn.commit()


def save_scan(
    url: str,
    normalized_url: str,
    classification: str,
    risk_score: int,
    phishing_probability: float,
    features: dict,
    threat_intelligence: dict,
    ai_explanation: str,
    recommendations: list,
    scan_type: str = "url",
    typosquatting_detected: bool = False,
    typosquatting_details: dict = None,
    safe_recommendations: dict = None
) -> int:
    """Inserts a new scan record (url, email, qr, or screenshot) and returns the created scan ID."""
    clean_type = (scan_type or "url").strip().lower()
    if clean_type not in ("url", "email", "qr", "screenshot"):
        clean_type = "url"

    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO scans (
                scan_type, url, normalized_url, classification, risk_score,
                phishing_probability, features_json, threat_intelligence_json,
                ai_explanation, recommendations,
                typosquatting_detected, typosquatting_details, safe_recommendations,
                incident_response_started, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
        """, (
            clean_type,
            url,
            normalized_url,
            classification,
            risk_score,
            phishing_probability,
            json.dumps(features),
            json.dumps(threat_intelligence),
            ai_explanation,
            json.dumps(recommendations),
            1 if typosquatting_detected else 0,
            json.dumps(typosquatting_details) if typosquatting_details is not None else None,
            json.dumps(safe_recommendations) if safe_recommendations is not None else None,
            datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
        ))
        conn.commit()
        return cursor.lastrowid


def mark_incident_response_started(scan_id: int) -> bool:
    """Marks that a user initiated guided Incident Response for the given scan ID."""
    try:
        with get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "UPDATE scans SET incident_response_started = 1 WHERE id = ?",
                (int(scan_id),)
            )
            conn.commit()
            return cursor.rowcount > 0
    except Exception:
        return False


def get_scan_by_id(scan_id: int):
    """Retrieves a single scan by primary key."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM scans WHERE id = ?", (scan_id,))
        row = cursor.fetchone()
        if row:
            d = dict(row)
            d["scan_type"] = d.get("scan_type") or "url"
            d["features"] = json.loads(d["features_json"]) if d.get("features_json") else {}
            d["threat_intelligence"] = json.loads(d["threat_intelligence_json"]) if d.get("threat_intelligence_json") else {}
            d["recommendations_list"] = json.loads(d["recommendations"]) if d.get("recommendations") else []
            d["typosquatting_detected"] = bool(d.get("typosquatting_detected", 0))
            d["typosquatting"] = (
                json.loads(d["typosquatting_details"])
                if d.get("typosquatting_details")
                else {
                    "detected": d["typosquatting_detected"],
                    "entered_domain": "",
                    "possible_legitimate_domain": None,
                    "similarity_score": 0,
                    "attack_type": None,
                    "reason": "No strong typosquatting pattern detected.",
                }
            )
            d["safe_browsing"] = (
                json.loads(d["safe_recommendations"])
                if d.get("safe_recommendations")
                else None
            )
            d["incident_response_started"] = bool(d.get("incident_response_started", 0))
            return d
        return None


def get_all_scans(filter_class=None, search_query=None, scan_type=None, limit=50, offset=0):
    """Retrieves scans across all types with optional classification, type, and search filtering."""
    with get_connection() as conn:
        cursor = conn.cursor()
        query = (
            "SELECT id, scan_type, url, normalized_url, classification, risk_score, "
            "phishing_probability, typosquatting_detected, incident_response_started, created_at "
            "FROM scans WHERE 1=1"
        )
        params = []

        if scan_type and scan_type.lower() != "all":
            query += " AND scan_type = ?"
            params.append(scan_type.lower())

        if filter_class and filter_class.lower() != "all":
            query += " AND classification = ?"
            params.append(filter_class.capitalize())

        if search_query:
            query += " AND (url LIKE ? OR normalized_url LIKE ?)"
            params.extend([f"%{search_query}%", f"%{search_query}%"])

        query += " ORDER BY id DESC LIMIT ? OFFSET ?"
        params.extend([limit, offset])

        cursor.execute(query, params)
        rows = cursor.fetchall()
        results = []
        for r in rows:
            item = dict(r)
            item["scan_type"] = item.get("scan_type") or "url"
            results.append(item)
        return results


def get_scan_stats():
    """Computes real database statistics for the Dashboard."""
    with get_connection() as conn:
        cursor = conn.cursor()
        
        cursor.execute("SELECT COUNT(*) as total FROM scans")
        total = cursor.fetchone()["total"]

        if total == 0:
            return {
                "total_scans": 0,
                "legitimate_count": 0,
                "suspicious_count": 0,
                "phishing_count": 0,
                "avg_risk_score": 0,
                "recent_scans": [],
                "risk_distribution": [0, 0, 0],
                "type_counts": {"url": 0, "email": 0, "qr": 0, "screenshot": 0}
            }

        cursor.execute("SELECT COUNT(*) as count FROM scans WHERE classification = 'Legitimate'")
        legitimate = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM scans WHERE classification = 'Suspicious'")
        suspicious = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM scans WHERE classification = 'Phishing'")
        phishing = cursor.fetchone()["count"]

        cursor.execute("SELECT AVG(risk_score) as avg_score FROM scans")
        avg_score = round(cursor.fetchone()["avg_score"] or 0, 1)

        cursor.execute("SELECT scan_type, COUNT(*) as count FROM scans GROUP BY scan_type")
        type_counts = {"url": 0, "email": 0, "qr": 0, "screenshot": 0}
        for row in cursor.fetchall():
            st = (row["scan_type"] or "url").lower()
            type_counts[st] = row["count"]

        # Recent 5 scans
        cursor.execute("SELECT id, scan_type, url, classification, risk_score, created_at FROM scans ORDER BY id DESC LIMIT 5")
        recent = []
        for r in cursor.fetchall():
            item = dict(r)
            item["scan_type"] = item.get("scan_type") or "url"
            recent.append(item)

        return {
            "total_scans": total,
            "legitimate_count": legitimate,
            "suspicious_count": suspicious,
            "phishing_count": phishing,
            "avg_risk_score": avg_score,
            "recent_scans": recent,
            "risk_distribution": [legitimate, suspicious, phishing],
            "type_counts": type_counts
        }

