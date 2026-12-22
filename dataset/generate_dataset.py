"""
PhishGuard AI - Dataset Generator
Generates a balanced, realistic benchmark dataset of legitimate and phishing URLs
for training and evaluating the Random Forest classifier.
"""

import os
import random
import csv

# Seed for reproducibility
random.seed(42)

LEGITIMATE_DOMAINS = [
    "google.com", "youtube.com", "facebook.com", "amazon.com", "wikipedia.org",
    "yahoo.com", "reddit.com", "netflix.com", "linkedin.com", "twitter.com",
    "instagram.com", "microsoft.com", "apple.com", "github.com", "stackoverflow.com",
    "nytimes.com", "cnn.com", "bbc.co.uk", "cloudflare.com", "adobe.com",
    "salesforce.com", "medium.com", "spotify.com", "dropbox.com", "zoom.us",
    "paypal.com", "ebay.com", "chase.com", "bankofamerica.com", "wellsfargo.com",
    "walmart.com", "target.com", "bestbuy.com", "quora.com", "craigslist.org",
    "imdb.com", "espn.com", "hulu.com", "pinterest.com", "tumblr.com",
    "twitch.tv", "patreon.com", "canva.com", "notion.so", "figma.com",
    "slack.com", "stripe.com", "shopify.com", "gitlab.com", "bitbucket.org",
    "whatsapp.com", "telegram.org", "signal.org", "vimeo.com", "dailymotion.com",
    "coursera.org", "edx.org", "khanacademy.org", "udemy.com", "mit.edu",
    "stanford.edu", "harvard.edu", "ox.ac.uk", "cam.ac.uk", "nature.com",
    "sciencedirect.com", "nih.gov", "cdc.gov", "nasa.gov", "un.org",
    "who.int", "weather.com", "accuweather.com", "forbes.com", "bloomberg.com",
    "wsj.com", "reuters.com", "theguardian.com", "washingtonpost.com", "economist.com",
    "oracle.com", "ibm.com", "cisco.com", "intel.com", "amd.com",
    "dell.com", "hp.com", "lenovo.com", "asus.com", "acer.com",
    "booking.com", "airbnb.com", "tripadvisor.com", "expedia.com", "kayak.com"
]

LEGITIMATE_PATHS = [
    "",
    "about",
    "contact",
    "privacy-policy",
    "terms-of-service",
    "products",
    "services",
    "pricing",
    "blog/posts/cybersecurity-trends-2026",
    "help/center/faq",
    "docs/api/v2/reference",
    "explore/categories/technology",
    "news/world/latest-updates",
    "downloads/software/release",
    "company/leadership/board",
    "careers/openings/software-engineer",
    "research/publications/ai-ethics",
    "events/annual-conference-2026",
    "support/troubleshooting/connectivity",
    "community/forum/discussions",
    "marketplace/templates/themes",
    "portfolio/creative-showcase",
    "press-room/announcements/archive",
    "solutions/enterprise/cloud-security"
]

PHISHING_TARGETS = [
    "paypal", "appleid", "netflix", "microsoft-login", "chase-online",
    "wellsfargo-secure", "bankofamerica-verify", "amazon-update",
    "google-drive", "secure-dropbox", "instagram-verify", "binance-login",
    "coinbase-auth", "facebook-security", "dhl-tracking", "fedex-notice",
    "irs-refund", "usps-package", "metamask-wallet", "trustwallet-verify"
]

PHISHING_TLDS = [
    "xyz", "top", "club", "buzz", "work", "info", "online",
    "site", "support", "vip", "icu", "click", "cc", "fit"
]

PHISHING_PATTERNS = [
    "login", "signin", "verify-account", "update-payment", "confirm-identity",
    "webscr-cmd-login", "session-expired", "auth-token-recovery", "wallet-sync",
    "kyc-verification", "claim-bonus", "security-alert-center", "password-reset",
    "unlock-account", "bill-payment-due", "re-activate-now"
]

SHORTENERS = [
    "bit.ly", "tinyurl.com", "is.gd", "cutt.ly", "shorturl.at", "rb.gy"
]

def generate_legitimate_url():
    domain = random.choice(LEGITIMATE_DOMAINS)
    scheme = "https://" if random.random() > 0.05 else "http://"
    path = random.choice(LEGITIMATE_PATHS)
    
    # Optionally add benign query parameters
    query = ""
    if random.random() > 0.7:
        params = [
            f"page={random.randint(1, 10)}",
            f"category={random.choice(['tech', 'news', 'help', 'docs'])}",
            f"lang={random.choice(['en', 'es', 'fr', 'de'])}",
            f"ref={random.choice(['home', 'nav', 'footer', 'search'])}"
        ]
        query = "?" + "&".join(random.sample(params, k=random.randint(1, 2)))
        
    url = f"{scheme}{domain}"
    if path:
        url += f"/{path}"
    if query:
        url += query
        
    return url

def generate_phishing_url():
    attack_type = random.choice(["ip_address", "brand_subdomain", "hyphen_typo", "shortener", "keyword_stuffed"])
    
    if attack_type == "ip_address":
        ip = f"{random.randint(100, 220)}.{random.randint(1, 250)}.{random.randint(1, 250)}.{random.randint(1, 250)}"
        scheme = "http://" if random.random() > 0.2 else "https://"
        path = random.choice(PHISHING_PATTERNS)
        target = random.choice(PHISHING_TARGETS)
        return f"{scheme}{ip}/{target}/{path}.php?id={random.randint(10000, 99999)}"
        
    elif attack_type == "brand_subdomain":
        brand = random.choice(PHISHING_TARGETS)
        action = random.choice(["secure", "portal", "verify", "auth", "account"])
        tld = random.choice(PHISHING_TLDS)
        domain = f"server-{random.randint(10, 99)}.{tld}"
        scheme = "http://" if random.random() > 0.4 else "https://"
        return f"{scheme}{brand}.{action}.{domain}/cgi-bin/login.php?client_id={random.randint(1000, 9999)}"
        
    elif attack_type == "hyphen_typo":
        brand = random.choice(PHISHING_TARGETS)
        tld = random.choice(PHISHING_TLDS)
        scheme = "http://" if random.random() > 0.3 else "https://"
        pattern = random.choice(PHISHING_PATTERNS)
        return f"{scheme}{brand}-security-update-{random.randint(10, 99)}.{tld}/{pattern}?session={random.randint(100000, 999999)}"
        
    elif attack_type == "shortener":
        short = random.choice(SHORTENERS)
        slug = "".join(random.choices("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", k=random.randint(6, 9)))
        return f"https://{short}/{slug}"
        
    else: # keyword_stuffed
        brand = random.choice(PHISHING_TARGETS)
        tld = random.choice(PHISHING_TLDS)
        action = random.choice(PHISHING_PATTERNS)
        scheme = "http://" if random.random() > 0.3 else "https://"
        return f"{scheme}secure-{brand}-login-portal.{tld}/account/verify/{action}?user_redirect=auth&token={random.randint(100000, 999999)}"

def main():
    os.makedirs("dataset", exist_ok=True)
    dataset_file = os.path.join("dataset", "phishing_dataset.csv")
    
    records = []
    num_samples_per_class = 1500
    
    # 1500 legitimate URLs
    for _ in range(num_samples_per_class):
        records.append((generate_legitimate_url(), 0))
        
    # 1500 phishing URLs
    for _ in range(num_samples_per_class):
        records.append((generate_phishing_url(), 1))
        
    # Shuffle dataset
    random.shuffle(records)
    
    with open(dataset_file, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["url", "label"])
        for url, label in records:
            writer.writerow([url, label])
            
    print(f"[+] Successfully generated dataset with {len(records)} samples ({num_samples_per_class} legitimate, {num_samples_per_class} phishing).")
    print(f"[+] Saved to: {dataset_file}")

if __name__ == "__main__":
    main()

