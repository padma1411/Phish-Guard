"""
PhishGuard AI - Database Seeder
Seeds initial representative scans into SQLite to populate the dashboard,
history, and analytics for final-year project demonstration.
"""

import os
import sys

# Add project root to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from services.url_analyzer import analyze_url_pipeline
from database.database import init_db, get_scan_stats

DEMO_URLS = [
    "https://www.google.com",
    "https://github.com/explore",
    "https://en.wikipedia.org/wiki/Computer_security",
    "http://192.168.1.15/paypal-account-verification/login.php",
    "http://secure-appleid-support-portal.top/verify/identity",
    "https://bit.ly/secure-banking-update-2026",
    "http://chase-online-banking-auth-center.xyz/signin",
    "https://www.coursera.org/learn/cybersecurity"
]

def seed():
    print("[*] Initializing database...")
    init_db()
    
    stats = get_scan_stats()
    if stats["total_scans"] >= len(DEMO_URLS):
        print(f"[*] Database already contains {stats['total_scans']} scans. Skipping demo seed.")
        return

    print(f"[*] Running initial demo evaluations for {len(DEMO_URLS)} representative URLs...")
    for url in DEMO_URLS:
        try:
            res = analyze_url_pipeline(url)
            if res.get("success"):
                print(f"  [+] Seeded: {url} -> {res['classification']} (Risk: {res['risk_score']}/100)")
            else:
                print(f"  [-] Failed: {url} ({res.get('error')})")
        except Exception as e:
            print(f"  [!] Error seeding {url}: {e}")

    stats_after = get_scan_stats()
    print("\n[+] Database seeded successfully!")
    print(f"    Total Scans: {stats_after['total_scans']}")
    print(f"    Safe:        {stats_after['legitimate_count']}")
    print(f"    Suspicious:  {stats_after['suspicious_count']}")
    print(f"    Phishing:    {stats_after['phishing_count']}")
    print(f"    Avg Score:   {stats_after['avg_risk_score']}/100")

if __name__ == "__main__":
    seed()

