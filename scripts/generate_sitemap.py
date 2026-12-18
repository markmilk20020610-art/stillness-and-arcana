#!/usr/bin/env python3
"""
GSC Sitemap Generator & Validator
Reads markdown frontmatter from content/ and tool routes,
generates public/sitemap-posts.xml, public/sitemap-tools.xml, and public/sitemap.xml,
and validates W3C <lastmod> format, per-file URL limits, and XML well-formedness.
"""

import argparse
import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from xml.dom import minidom

DEFAULT_BASE_URL = "https://domain.com"
ROOT_DIR = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT_DIR / "content"
PUBLIC_DIR = ROOT_DIR / "public"
MAX_URLS_PER_SITEMAP = 2000

W3C_DATETIME_RE = re.compile(
    r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$"
)

TOOLS_ROUTES = [
    {"path": "/tools/daily-tarot-pull/", "lastmod": "2026-12-18T12:00:00+00:00", "priority": "0.9"},
    {"path": "/tools/life-path-angel-number-lookup/", "lastmod": "2026-12-18T12:00:00+00:00", "priority": "0.9"},
]


def parse_frontmatter(md_path: Path) -> dict:
    text = md_path.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---", text, re.DOTALL)
    if not match:
        raise ValueError(f"Missing frontmatter in {md_path}")
    data = {}
    for line in match.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            data[k.strip()] = v.strip().strip('"').strip("'")
    return data


def validate_lastmod(value: str, source: str) -> str:
    if not W3C_DATETIME_RE.match(value):
        raise ValueError(f"Invalid W3C <lastmod> '{value}' in {source}")
    return value


def prettify_xml(elem: ET.Element) -> str:
    rough = ET.tostring(elem, encoding="utf-8")
    xml_str = minidom.parseString(rough).toprettyxml(indent="  ", encoding="utf-8").decode("utf-8")
    # Validate XML well-formedness
    ET.fromstring(xml_str.encode("utf-8"))
    return xml_str


def build_urlset(entries: list[dict], filename: str) -> str:
    if len(entries) > MAX_URLS_PER_SITEMAP:
        raise ValueError(f"{filename} exceeds {MAX_URLS_PER_SITEMAP} URLs ({len(entries)})")

    urlset = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    latest_lastmod = "1970-01-01T00:00:00+00:00"
    for item in entries:
        lm = validate_lastmod(item["lastmod"], item["loc"])
        if lm > latest_lastmod:
            latest_lastmod = lm
        url_el = ET.SubElement(urlset, "url")
        ET.SubElement(url_el, "loc").text = item["loc"]
        ET.SubElement(url_el, "lastmod").text = lm
        ET.SubElement(url_el, "priority").text = item.get("priority", "0.7")

    out_path = PUBLIC_DIR / filename
    out_path.write_text(prettify_xml(urlset), encoding="utf-8")
    print(f"[OK] Generated {out_path} ({len(entries)} URLs, latest={latest_lastmod})")
    return latest_lastmod


def build_sitemap_index(base_url: str, sitemaps: list[tuple[str, str]]) -> None:
    index = ET.Element("sitemapindex", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for name, latest_lastmod in sitemaps:
        sm = ET.SubElement(index, "sitemap")
        ET.SubElement(sm, "loc").text = f"{base_url}/{name}"
        ET.SubElement(sm, "lastmod").text = latest_lastmod

    out_path = PUBLIC_DIR / "sitemap.xml"
    out_path.write_text(prettify_xml(index), encoding="utf-8")
    print(f"[OK] Generated {out_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate GSC sitemaps.")
    parser.add_argument(
        "--base-url",
        default=os.environ.get("SITE_BASE_URL", DEFAULT_BASE_URL),
        help="Production base URL (e.g. https://velvetandvoid.com)",
    )
    args = parser.parse_args()
    base_url = args.base_url.rstrip("/")

    if base_url == DEFAULT_BASE_URL:
        print("[WARN] Using placeholder domain 'https://domain.com'. Set --base-url or SITE_BASE_URL before production.")

    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

    post_entries = []
    for md_file in sorted(CONTENT_DIR.glob("*.md")):
        meta = parse_frontmatter(md_file)
        category = meta.get("category", "blog")
        slug = meta.get("slug") or md_file.stem
        lastmod = meta.get("lastmod", "2026-12-18T12:00:00+00:00")
        post_entries.append({
            "loc": f"{base_url}/{category}/{slug}/",
            "lastmod": lastmod,
            "priority": "0.7",
        })

    tool_entries = [
        {
            "loc": f"{base_url}{t['path']}",
            "lastmod": t["lastmod"],
            "priority": t["priority"],
        }
        for t in TOOLS_ROUTES
    ]

    posts_lm = build_urlset(post_entries, "sitemap-posts.xml")
    tools_lm = build_urlset(tool_entries, "sitemap-tools.xml")
    build_sitemap_index(base_url, [("sitemap-posts.xml", posts_lm), ("sitemap-tools.xml", tools_lm)])


if __name__ == "__main__":
    main()
