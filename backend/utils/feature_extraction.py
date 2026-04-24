import re
from urllib.parse import urlparse

def extract_features(url):
    """
    Extracts specific features from a given URL for phishing detection.
    
    Features extracted:
    - url_length: Length of the URL string
    - num_dots: Number of dots '.' in the URL
    - has_https: 1 if URL uses HTTPS, 0 otherwise
    - special_chars: Count of special characters (@, -, _)
    - suspicious_words: Count of suspicious keywords (login, verify, bank, secure)
    """
    
    # 1. URL Length
    url_length = len(url)
    
    # 2. Number of dots
    num_dots = url.count('.')
    
    # 3. HTTPS presence
    parsed_url = urlparse(url)
    has_https = 1 if parsed_url.scheme.lower() == 'https' else 0
    
    # 4. Count of special characters (@, -, _)
    special_chars = url.count('@') + url.count('-') + url.count('_')
    
    # 5. Suspicious keywords
    suspicious_keywords = ['login', 'verify', 'bank', 'secure', 'account', 'update', 'confirm', 'free', 'admin', 'auth']
    url_lower = url.lower()
    suspicious_words_count = sum(1 for word in suspicious_keywords if word in url_lower)
    
    features = {
        "url_length": url_length,
        "num_dots": num_dots,
        "has_https": has_https,
        "special_chars": special_chars,
        "suspicious_words": suspicious_words_count
    }
    
    # Return as list for model input, and dict for API response
    feature_list = [url_length, num_dots, has_https, special_chars, suspicious_words_count]
    
    return feature_list, features
