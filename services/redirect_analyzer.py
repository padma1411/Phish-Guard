"""
PhishGuard AI - Safe HTTP Redirect & URL Shortener Tracing Engine
Analyzes redirect chains safely with passive HEAD requests, strict timeouts,
and hop count restrictions to prevent tracking loops or malicious payload delivery.
"""

import requests
from urllib.parse import urlparse
from ml.feature_extractor import SHORTENING_SERVICES, normalize_url


def analyze_redirect_chain(url: str, max_hops: int = 3, timeout_sec: float = 3.5) -> dict:
    """
    Safely inspects HTTP redirects for a URL.
    Returns:
    {
        "is_shortened": bool,
        "redirect_count": int,
        "is_redirected": bool,
        "hops": list of dicts,
        "final_url": str,
        "status": "completed" | "timed_out" | "error"
    }
    """
    clean_url = normalize_url(url)
    parsed = urlparse(clean_url)
    domain = parsed.netloc.lower()

    # Detect if host is a known shortener
    is_short = any(s in domain for s in SHORTENING_SERVICES)

    hops = []
    current_url = clean_url
    redirect_count = 0
    status = "completed"

    headers = {
        "User-Agent": "PhishGuard-AI-Security-Scanner/1.0 (+https://phishguard.ai/bot)"
    }

    try:
        session = requests.Session()
        session.max_redirects = max_hops

        for hop_index in range(max_hops):
            try:
                # Use passive HEAD request to inspect headers without downloading body
                resp = session.head(
                    current_url,
                    allow_redirects=False,
                    timeout=timeout_sec,
                    headers=headers
                )

                hops.append({
                    "step": hop_index + 1,
                    "url": current_url,
                    "status_code": resp.status_code,
                    "location": resp.headers.get("Location")
                })

                # Check if response is a redirect status
                if resp.status_code in (301, 302, 303, 307, 308) and "Location" in resp.headers:
                    next_url = resp.headers["Location"]
                    # Handle relative redirects
                    if not next_url.startswith("http"):
                        next_url = requests.compat.urljoin(current_url, next_url)
                    current_url = next_url
                    redirect_count += 1
                else:
                    break

            except requests.exceptions.Timeout:
                status = "timed_out"
                break
            except requests.exceptions.RequestException:
                status = "connection_failed"
                break

    except Exception:
        status = "error"

    is_redirected = redirect_count > 0

    return {
        "is_shortened": is_short,
        "redirect_count": redirect_count,
        "is_redirected": is_redirected,
        "hops": hops,
        "final_url": current_url if is_redirected else clean_url,
        "status": status,
        "summary": (
            f"Traced {redirect_count} redirect(s) leading to {current_url}"
            if is_redirected else "No HTTP redirects detected; target resolves directly."
        )
    }


if __name__ == "__main__":
    res = analyze_redirect_chain("https://bit.ly/3xY9kL")
    print("Redirect Analysis Test:", res)

