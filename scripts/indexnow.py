#!/usr/bin/env python3
"""
Submit the site's URLs to search engines via the IndexNow protocol.

IndexNow is a free, open protocol supported by Bing, Yandex, Seznam and
several other engines. Google does not participate directly, but Bing feeds
Google's results, and IndexNow is the fastest way to get a changed page
crawled and indexed.

Requires an IndexNow key file at /public/<key>.txt (already generated).
Usage: python3 scripts/indexnow.py
"""

import json
import os
import sys
import urllib.request

SITE_URL = "https://sudarshan-mywebsite-0d96.vercel.app"
KEY_FILE = "/tmp/indexnow_key"
KEY_LOCATION = "/tmp/indexnow_key_location"

ENDPOINTS = [
    "https://api.indexnow.org/indexnow",
    "https://api.bing.com/indexnow",
]

PATHS = [
    "/",
    "/business-website-development",
    "/restaurant-website-design",
    "/3d-web-development",
    "/web-developer-kalaburagi",
    "/contact",
    "/blog",
    "/blog/how-to-hire-a-website-creator",
    "/blog/restaurant-website-design-guide",
    "/blog/core-web-vitals-for-websites",
    "/blog/3d-web-experiences-guide",
    "/blog/website-creator-checklist",
    "/blog/small-business-local-seo",
]


def build_payload() -> dict:
    with open(KEY_FILE, "r", encoding="utf-8") as handle:
        key = handle.read().strip()

    host = SITE_URL.replace("https://", "").replace("http://", "").rstrip("/")

    return {
        "host": host,
        "key": key,
        "keyLocation": f"{SITE_URL}/{key}.txt",
        "urlList": [f"{SITE_URL}{path}" for path in PATHS],
    }


def submit(payload: dict) -> bool:
    body = json.dumps(payload).encode("utf-8")
    headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Host": payload["host"],
        "User-Agent": "SudarshanPortfolio/1.0",
    }

    ok = False
    for endpoint in ENDPOINTS:
        try:
            request = urllib.request.Request(
                endpoint, data=body, headers=headers, method="POST"
            )
            with urllib.request.urlopen(request, timeout=30) as response:
                status = response.status
            print(f"  {endpoint} -> HTTP {status}")
            if status in (200, 202):
                ok = True
        except urllib.error.HTTPError as error:
            print(f"  {endpoint} -> HTTP {error.code} {error.reason}")
        except Exception as error:  # noqa: BLE001
            print(f"  {endpoint} -> ERROR {error}")

    return ok


def main() -> int:
    if not os.path.exists(KEY_FILE):
        print(f"Missing key file at {KEY_FILE}")
        return 1

    payload = build_payload()
    print(f"Submitting {len(payload['urlList'])} URLs to IndexNow")
    for url in payload["urlList"]:
        print(f"  {url}")

    if submit(payload):
        print("IndexNow submission accepted.")
        return 0

    print("IndexNow submission did not succeed on any endpoint.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
