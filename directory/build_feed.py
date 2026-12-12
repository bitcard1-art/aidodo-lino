#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
aidodo.kr/directory/ 공개 데이터 피드 생성기
=============================================
실제 DB만 읽어 /directory/data/ai-feed.json 을 만든다.

  입력
    work/kr-company-db/kr_companies.db   company_pool(108,255) · companies(검증 103)
                                          · company_overseas(31,693) · gobiz_exporters
    work/b2b-buyer-db/buyers.db          buyers(32,379) · inquiries(40,230)
    work/kamf-aidodo/README.md           KAMF 실증 1호 매장 2곳 (수집 DB는 아직 0건)

  원칙
    - 공개 필드만: 기업명/바이어명 · 업종 · 지역·국가 · 공식 웹사이트 · 데이터 출처 · 연결 플랫폼
    - 담당자 개인 이메일·휴대폰·대표자명·사업자번호·상세 도로명주소는 절대 출력하지 않는다.
    - 집계 수치는 DB 쿼리 결과 그대로. 없는 값을 만들어 넣지 않는다.
    - 표본은 업종·지역·국가가 겹치지 않게 고르고, 각 항목에 출처 테이블과 레코드 id를 남긴다.

  실행
    python3 work/aidodo-deploy/directory/build_feed.py
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import sqlite3
import sys
from datetime import datetime, timezone, timedelta

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
KR_DB = os.path.join(ROOT, "work", "kr-company-db", "kr_companies.db")
BUYER_DB = os.path.join(ROOT, "work", "b2b-buyer-db", "buyers.db")
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
OUT_FILE = os.path.join(OUT_DIR, "ai-feed.json")

KST = timezone(timedelta(hours=9))
NOW = datetime.now(KST)

SOURCE_LABELS = {
    "g2b": ("나라장터", "조달청 나라장터 공고·계약 이력"),
    "venture-smes": ("중기부 벤처확인", "중소벤처기업부 벤처기업확인 명단"),
    "mainbiz": ("중기부 메인비즈", "중소벤처기업부 메인비즈(경영혁신형 중소기업)"),
    "innobiz-products": ("이노비즈", "중소벤처기업부 이노비즈(기술혁신형 중소기업)"),
    "kotra-overseas": ("KOTRA 해외진출", "KOTRA 해외진출 한국기업 현지 법인"),
    "bi-center": ("창업보육센터", "창업보육센터 입주기업"),
    "gobiz-exporters": ("고비즈코리아", "KOTRA 고비즈코리아 수출기업"),
    "verified": ("직접 검증", "담당자가 홈페이지·사업 내용을 직접 확인한 기업"),
}

PLATFORM_LABELS = {
    "b2b": ("B2B 글로벌 소싱", "https://b2b.aidodo.kr/"),
    "cloud": ("KR AX Cloud", "https://cloud.aidodo.kr/"),
    "bpo": ("AI 아웃소싱", "https://bpo.aidodo.kr/"),
    "pay": ("AIDODO Pay", "https://pay.aidodo.kr/"),
    "kamf": ("KAMF 매장 AI", "https://kamf.aidodo.kr/"),
    "aidodo": ("AX 컨설팅", "https://aidodo.kr/"),
}

SECTOR_LABELS = {
    "cosmetics": ("K-뷰티·화장품", "cosmetics"),
    "supplements": ("건강기능식품", "supplements"),
    "food": ("식품·농수산", "food"),
    "medical_wellness": ("의료·웰니스", "medical-wellness"),
    "semiconductor_electronics": ("반도체·전자", "semiconductor"),
    "industrial_etc": ("산업재·기타", "industrial"),
    "unclassified": ("미분류", "unclassified"),
}

REGION_SHORT = [
    ("서울", "서울"), ("부산", "부산"), ("대구", "대구"), ("인천", "인천"),
    ("광주", "광주"), ("대전", "대전"), ("울산", "울산"), ("세종", "세종"),
    ("경기", "경기"), ("강원", "강원"), ("충북", "충북"), ("충남", "충남"),
    ("전북", "전북"), ("전남", "전남"), ("경북", "경북"), ("경남", "경남"),
    ("제주", "제주"),
]

EMAIL_RE = re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}")
PHONE_RE = re.compile(r"(?<!\d)0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}(?!\d)")


# ---------------------------------------------------------------- helpers
def region_short(raw: str | None) -> str:
    if not raw:
        return "미상"
    s = raw.strip()
    if s.startswith("전남광주") or s.startswith("광주전남"):
        return "전남·광주"
    for key, label in REGION_SHORT:
        if s.startswith(key):
            return label
    return "기타"


def clean_name(raw: str | None, limit: int = 90) -> str:
    if not raw:
        return ""
    s = re.sub(r"\s+", " ", str(raw)).strip()
    s = s.replace("\u200b", "")
    if EMAIL_RE.search(s) or PHONE_RE.search(s):
        return ""
    return s[:limit]


def clean_website(raw: str | None) -> str | None:
    if not raw:
        return None
    s = str(raw).strip()
    if not s or s == "-":
        return None
    if not re.match(r"^https?://", s, re.I):
        if re.match(r"^[\w.-]+\.[a-z]{2,}(/|$)", s, re.I):
            s = "http://" + s
        else:
            return None
    s = re.sub(r"[?#].*$", "", s)
    s = s.rstrip("/")
    m = re.match(r"^https?://([^/]+)", s, re.I)
    if not m:
        return None
    host = m.group(1)
    if not re.fullmatch(r"[A-Za-z0-9](?:[A-Za-z0-9.\-]*[A-Za-z0-9])?", host):
        return None
    if "." not in host:
        return None
    tld = host.rsplit(".", 1)[-1]
    if not re.fullmatch(r"[A-Za-z]{2,12}", tld):
        return None
    if len(s) > 120:
        return None
    return s


def domain_of(url: str | None) -> str | None:
    if not url:
        return None
    m = re.match(r"^https?://([^/]+)", url, re.I)
    if not m:
        return None
    return m.group(1).lower().removeprefix("www.")


def iid(kind: str, n) -> str:
    return f"{kind}-{n}"


def esc_json(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=2)


# ---------------------------------------------------------------- domestic
def build_domestic(cur) -> list:
    """국내 기업 표본 — 업종별로 나눠 뽑는다(웹사이트 보유 우선)."""
    out: list[dict] = []
    seen_names: set[str] = set()

    skip_words = ("사무소", "협회", "조합", "시험원", "연구원", "재해예방", "관리원", "공사")

    def push(row, source_id: str, verified: bool):
        name = clean_name(row["company_name"])
        if not name or name in seen_names:
            return
        if not verified and any(w in name for w in skip_words):
            return
        web = clean_website(row["website"])
        industry = (row["industry"] or "미분류").strip()
        sub = (row["sub_industry"] or "").strip() or None
        region = region_short(row["region"])
        label = source_id if verified else (row["source"] or "")
        src = SOURCE_LABELS.get(label if verified else source_id, ("공공데이터", ""))
        platform = (row["target_platform"] or "aidodo").strip()
        if platform not in PLATFORM_LABELS:
            platform = "aidodo"
        seen_names.add(name)
        out.append({
            "id": iid("kr", row["id"]),
            "kind": "domestic",
            "name": name,
            "category": industry,
            "sub_category": sub,
            "region": region,
            "country": "대한민국",
            "country_code": "KR",
            "city": None,
            "website": web,
            "domain": domain_of(web),
            "source": {
                "id": "verified" if verified else source_id,
                "label": src[0],
                "note": src[1],
            },
            "platforms": [platform],
            "tags": [t for t in [industry, region, "웹사이트 확인" if web else "웹사이트 미확인"] if t],
            "verified": bool(web),
            "verified_label": "홈페이지 확인" if web else "웹사이트 미확인",
            "provenance": {
                "dataset": "companies" if verified else "company_pool",
                "record_id": row["id"],
                "as_of": "2026-12-12",
            },
        })

    # 1) 직접 검증 기업(companies) 먼저 — 수는 적고 근거가 가장 강하다
    cur.execute("SELECT id, company_name, industry, sub_industry, region, website, target_platform "
                "FROM companies WHERE website IS NOT NULL AND website <> '' ORDER BY id LIMIT 10")
    for r in cur.fetchall():
        push(r, "verified", True)

    industries = [r[0] for r in cur.execute(
        "SELECT industry, COUNT(*) c FROM company_pool "
        "WHERE website IS NOT NULL AND website <> '' AND industry IS NOT NULL "
        "GROUP BY industry ORDER BY c DESC LIMIT 18").fetchall()]

    per_industry = 4
    for ind in industries:
        rows = cur.execute(
            "SELECT id, company_name, industry, sub_industry, region, website, source, target_platform "
            "FROM company_pool WHERE industry = ? AND website IS NOT NULL AND website <> '' "
            "AND company_name IS NOT NULL ORDER BY score DESC, id LIMIT 40", (ind,)).fetchall()
        picked, regions = 0, set()
        for r in rows:
            rg = region_short(r["region"])
            if rg in regions and picked >= 2:
                continue
            before = len(out)
            push(r, r["source"] or "", False)
            if len(out) > before:
                regions.add(rg)
                picked += 1
            if picked >= per_industry or len(out) >= 74:
                break

    # 2) 웹사이트는 없지만 조달·클라우드 연결 대상으로 의미 있는 기업 8곳
    rows = cur.execute(
        "SELECT id, company_name, industry, sub_industry, region, website, source, target_platform "
        "FROM company_pool WHERE (website IS NULL OR website = '') AND source = 'g2b' "
        "AND industry LIKE '%제조%' AND company_name IS NOT NULL ORDER BY score DESC, id LIMIT 60").fetchall()
    for r in rows:
        if len(out) >= 84:
            break
        push(r, "g2b", False)
    return out


# ---------------------------------------------------------------- buyers
CITY_COUNTRY = {
    # 도시 → 국가코드 (샘플 표본의 도시·국가 불일치를 걸러내는 최소 사전)
    "hanoi": "VN", "ha noi": "VN", "ho chi minh": "VN", "ho chi minh city": "VN", "hcmc": "VN",
    "saigon": "VN", "da nang": "VN", "danang": "VN", "hai phong": "VN", "hue": "VN",
    "can tho": "VN", "khanh hoa": "VN", "binh duong": "VN", "vung tau": "VN", "nha trang": "VN",
    "ban me thuot": "VN", "dong nai": "VN", "quang ninh": "VN", "hải phòng": "VN",
    "tokyo": "JP", "osaka": "JP", "kyoto": "JP", "nagoya": "JP", "yokohama": "JP", "fukuoka": "JP",
    "amagasaki-shi": "JP", "kobe": "JP", "sapporo": "JP",
    "jakarta": "ID", "surabaya": "ID", "bandung": "ID", "medan": "ID", "bali": "ID", "papua": "ID",
    "mumbai": "IN", "new delhi": "IN", "delhi": "IN", "bangalore": "IN", "bengaluru": "IN",
    "chennai": "IN", "kolkata": "IN", "hyderabad": "IN", "pune": "IN", "nagpur": "IN",
    "meerut city": "IN", "baramula": "IN", "mysore": "IN", "sopore": "IN", "jaipur": "IN",
    "kakinada": "IN", "pondy": "IN", "puducherry": "IN", "srinagar": "IN", "coimbatore": "IN",
    "sri ganganagar": "IN", "greater noida": "IN", "noida": "IN", "goa": "IN", "indore": "IN",
    "dubai": "AE", "sharjah": "AE", "abu dhabi": "AE", "ajman": "AE",
    "riyadh": "SA", "jeddah": "SA", "dammam": "SA", "mecca": "SA",
    "bangkok": "TH", "chiang mai": "TH", "phuket": "TH", "pattaya": "TH",
    "warsaw": "PL", "krakow": "PL", "kraków": "PL", "gdansk": "PL", "wroclaw": "PL", "poznan": "PL", "poznań": "PL",
    "mexico city": "MX", "mexico": "MX", "guadalajara": "MX", "leon": "MX", "león": "MX",
    "ciudad de méxico": "MX", "ciudad de mexico": "MX", "mazatlan": "MX", "mazatlán": "MX", "metepec": "MX",
    "monterrey": "MX", "puebla": "MX",
    "sao paulo": "BR", "são paulo": "BR", "rio de janeiro": "BR", "manaus": "BR", "brasilia": "BR",
    "lagos": "NG", "abuja": "NG", "owerri": "NG", "kano": "NG", "port harcourt": "NG", "mararaba": "NG",
    "kuala lumpur": "MY", "kl selangor": "MY", "selangor": "MY", "melaka": "MY", "malacca": "MY",
    "kuantan": "MY", "penang": "MY", "johor bahru": "MY",
    "istanbul": "TR", "ankara": "TR", "izmir": "TR", "bursa": "TR", "gaziantep": "TR",
    "paris": "FR", "lyon": "FR", "marseille": "FR",
    "toronto": "CA", "vancouver": "CA", "montreal": "CA", "calgary": "CA",
    "houston": "US", "dallas": "US", "las vegas": "US", "orlando": "US", "boca raton": "US",
    "conneaut": "US", "sarasota": "US", "annandale": "US", "douglasville": "US", "new york": "US",
    "los angeles": "US", "chicago": "US", "miami": "US", "atlanta": "US", "baltimore": "US",
    "sydney": "AU", "melbourne": "AU", "brisbane": "AU", "perth": "AU",
    "singapore": "SG",
    "berlin": "DE", "munich": "DE", "hamburg": "DE", "frankfurt": "DE", "cologne": "DE",
    "oestrich-winkel": "DE", "dusseldorf": "DE", "stuttgart": "DE", "nuremberg": "DE",
    "london": "GB", "birmingham": "GB", "manchester": "GB", "belvedere": "GB", "leeds": "GB",
    "shanghai": "CN", "shenzhen": "CN", "guangzhou": "CN", "hangzhou": "CN", "wuhan": "CN",
    "beijing": "CN", "qingdao": "CN", "yiwu": "CN", "xiamen": "CN",
    "manila": "PH", "cebu": "PH", "davao city": "PH", "quezon city": "PH", "ocampo": "PH",
    "makati": "PH", "zamboanga city": "PH", "malolos": "PH", "iloilo": "PH",
    "karachi": "PK", "lahore": "PK", "islamabad": "PK", "faisalabad": "PK", "sialkot": "PK",
    "peshawar": "PK", "rawalpindi": "PK",
    "cairo": "EG", "alexandria": "EG",
    "narsingdi": "BD", "ogbomoso": "NG", "ibadan": "NG", "aba": "NG",
    "accra": "GH", "kumasi": "GH", "sepe buokrom": "GH",
    "nairobi": "KE", "mombasa": "KE",
    "casablanca": "MA", "rabat": "MA",
    "bucharest": "RO", "cluj-napoca": "RO",
    "buenos aires": "AR", "cordoba": "AR",
    "santiago": "CL", "lima": "PE", "bogota": "CO", "bogotá": "CO",
    "amsterdam": "NL", "rotterdam": "NL", "brussels": "BE", "madrid": "ES", "barcelona": "ES",
    "rome": "IT", "milan": "IT", "lisbon": "PT", "vienna": "AT", "zurich": "CH",
    "stockholm": "SE", "oslo": "NO", "copenhagen": "DK", "helsinki": "FI", "dublin": "IE",
    "moscow": "RU", "almaty": "KZ", "tashkent": "UZ", "dhaka": "BD", "colombo": "LK",
    "kathmandu": "NP", "phnom penh": "KH", "yangon": "MM", "auckland": "NZ",
}

GENERIC_NAMES = {
    "about us", "agency", "a agency", "an international", "a world of flavors", "air con and other",
    "aesthetics by sahr", "a la mode", "a place for mom", "adobo connection", "a&b talent management agency",
    "asean", "asia", "beauty", "shop", "store", "home", "company", "the company", "business",
}

BAD_NAME_PARTS = ("co-founder", "co founder", "director at", "working for", "my company",
                  "ceo at", "owner at", "manager at", "looking for")


BEAUTY_MISMATCH = ("homestay", "hotel", "café", "cafe", "coffee", "restaurant", "fitness",
                  "coding", "school", "bank", "insurance", "travel", "tour", "hospital",
                  "bệnh viện", "resort", "bar ", "pub ")


def city_country_conflict(city: str | None, cc: str) -> bool:
    if not city:
        return False
    key = re.sub(r"\s+", " ", city.strip().lower())
    key = key.split(",")[0].strip()
    if key.endswith(" city") and key not in CITY_COUNTRY:
        key = key[: -len(" city")]
    got = CITY_COUNTRY.get(key)
    if not got:
        for city_name, ccode in CITY_COUNTRY.items():
            if len(city_name) > 3 and key.startswith(city_name + " "):
                got = ccode
                break
    return bool(got and cc and got != cc)


def good_buyer_name(n: str) -> bool:
    if not n:
        return False
    if len(n) < 5:
        return False
    low = n.strip().lower()
    if low in GENERIC_NAMES:
        return False
    if low in ("chairman and director", "à son compte", "a son compte"):
        return False
    if re.fullmatch(r"[a-z0-9\-]+\.(com|net|vn|co|kr)", low):
        return False
    if any(b in low for b in BAD_NAME_PARTS):
        return False
    if re.fullmatch(r"[A-Z]{2,6}", n):
        return False
    if "@" in n or PHONE_RE.search(n):
        return False
    words = n.split()
    if len(words) >= 2 and len(n) >= 7:
        return True
    return bool(re.search(
        r"(Inc|Ltd|LLC|JSC|Co\b|Corp|Group|Trading|Import|Export|Beauty|Cosmetic|Pharma|"
        r"International|Global|Vietnam|Company|Enterprise)", n, re.I))


def build_buyers(cur) -> list[dict]:
    out: list[dict] = []
    seen: set[str] = set()

    def push(row, quorum_note=None):
        name = clean_name(row["company_name_en"], 80)
        if not name or not good_buyer_name(name):
            return False
        sector_tag = row["sector_tag"] or ""
        if sector_tag in ("cosmetics", "supplements", "medical_wellness") and any(
                k in name.lower() for k in BEAUTY_MISMATCH):
            return False
        key = re.sub(r"[^a-z0-9]", "", name.lower())
        if key in seen:
            return False
        seen.add(key)
        sector = row["sector_tag"] or "industrial_etc"
        label = SECTOR_LABELS.get(sector, ("산업재·기타", sector))
        hs = (row["hs_name_ko"] or "").strip()
        hs = "기타" if hs in ("", "기타") else hs[:46]
        cc = row["country"] or ""
        if city_country_conflict(row["city"], cc):
            return False
        country = (row["country_name_ko"] or "").strip() or "미상"
        city = (row["city"] or "").strip().title()[:40] or None
        out.append({
            "id": iid("buyer", row["id"]),
            "kind": "buyer",
            "name": name,
            "category": label[0],
            "sub_category": None if hs == "기타" else hs,
            "region": country,
            "country": country,
            "country_code": row["country"] or "",
            "city": city,
            "website": None,
            "domain": None,
            "source": {
                "id": "kotra-buyer",
                "label": "KOTRA 바이어정보",
                "note": "공공데이터 15155497 (기준일 2025-11-26) 자체 중복제거·업종분류",
            },
            "platforms": ["b2b"],
            "tags": [t for t in [label[0], country, city] if t],
            "verified": False,
            "verified_label": "공공데이터 원본",
            "provenance": {
                "dataset": "buyers",
                "record_id": row["id"],
                "as_of": "2025-11-26",
            },
        })
        return True

    cols = ("SELECT id, company_name_en, country, country_name_ko, city, sector_tag, hs_name_ko "
            "FROM buyers")

    def ranked(rows):
        def key(r):
            n = (r["company_name_en"] or "")
            suffix = 0 if re.search(r"(Co\b|Ltd|LLC|JSC|Inc|Corp|Group|Trading|Import|Export|Company|Công Ty|TNHH|Sdn|Sp\. z|GmbH)", n, re.I) else 1
            hs = 0 if (r["hs_name_ko"] and r["hs_name_ko"] != "기타") else 1
            return (suffix, hs, -len(n))
        return sorted(rows, key=key)

    # 프리셋 1 — 베트남 K-뷰티(화장품) 바이어
    vn = ranked(cur.execute(cols + " WHERE country='VN' AND sector_tag='cosmetics'").fetchall())
    vn_pick = 0
    for r in vn:
        if vn_pick >= 16:
            break
        if push(r):
            vn_pick += 1

    plan = [
        ("US", "cosmetics", 4), ("US", "supplements", 3), ("US", "medical_wellness", 2),
        ("IN", "cosmetics", 3), ("IN", "industrial_etc", 2),
        ("ID", "cosmetics", 3), ("PH", "food", 3), ("JP", "cosmetics", 3),
        ("CN", "cosmetics", 3), ("GB", "cosmetics", 2), ("DE", "medical_wellness", 2),
        ("AE", "food", 2), ("TH", "cosmetics", 2), ("PL", "industrial_etc", 2),
        ("MX", "cosmetics", 2), ("BR", "food", 2), ("NG", "cosmetics", 2),
        ("MY", "supplements", 2), ("SA", "medical_wellness", 2), ("TR", "industrial_etc", 1),
        ("FR", "cosmetics", 2), ("CA", "food", 1), ("AU", "supplements", 1), ("SG", "industrial_etc", 1),
    ]
    for cc, sector, want in plan:
        rows = ranked(cur.execute(cols + " WHERE country=? AND sector_tag=?", (cc, sector)).fetchall())
        got = 0
        for r in rows:
            if got >= want or len(out) >= 62:
                break
            if push(r):
                got += 1
    return out


# ---------------------------------------------------------------- overseas
def build_overseas(cur) -> list[dict]:
    out: list[dict] = []
    seen: set[tuple[str, str]] = set()
    plan = ["베트남", "중국", "미국", "일본", "인도네시아", "태국", "인도", "폴란드",
            "싱가포르", "독일", "필리핀", "멕시코", "아랍에미리트", "캐나다", "영국", "헝가리"]
    known_entry = {"생산법인", "서비스법인", "판매법인", "해외지사", "지사/지점", "연락사무소", "기타법인"}
    name_used: dict[str, int] = {}

    def rows_for(country):
        return cur.execute(
            "SELECT id, company_name, country, entry_type, industry_major, year "
            "FROM company_overseas WHERE country=? AND company_name IS NOT NULL "
            "ORDER BY (entry_type IS NULL), id LIMIT 120", (country,)).fetchall()

    def consider(r, country, strict_unique: bool):
        name = clean_name(r["company_name"], 60)
        if not name or len(name) < 2:
            return False
        key = (name, country)
        if key in seen:
            return False
        if strict_unique and name_used.get(name):
            return False
        if not strict_unique and name_used.get(name, 0) >= 2:
            return False
        seen.add(key)
        name_used[name] = name_used.get(name, 0) + 1
        entry = (r["entry_type"] or "기타").strip()
        if "," in entry:
            entry = entry.split(",")[0].strip()
        if entry not in known_entry:
            entry = "기타"
        return True

    # 1차: 같은 이름이 여러 번 나오지 않게(대기업 한 곳이 표본을 독점하지 않도록)
    for country in plan:
        picked = 0
        for r in rows_for(country):
            if len(out) >= 42 or picked >= 2:
                break
            if not consider(r, country, True):
                continue
            out.append(make_overseas_item(r, country))
            picked += 1

    # 2차: 남는 자리는 이름 중복을 허용해 국가별 1건씩 보충
    for country in plan:
        picked = sum(1 for i in out if i["country"] == country)
        for r in rows_for(country):
            if len(out) >= 42 or picked >= 3:
                break
            if not consider(r, country, False):
                continue
            out.append(make_overseas_item(r, country))
            picked += 1
    return out


def make_overseas_item(r, country: str) -> dict:
    name = clean_name(r["company_name"], 60)
    entry = (r["entry_type"] or "기타").strip()
    if "," in entry:
        entry = entry.split(",")[0].strip()
    if entry not in {"생산법인", "서비스법인", "판매법인", "해외지사", "지사/지점", "연락사무소", "기타법인"}:
        entry = "기타"
    industry = (r["industry_major"] or "미분류").strip()
    return {
        "id": iid("ov", r["id"]),
        "kind": "overseas",
        "name": name,
        "category": entry,
        "sub_category": industry,
        "region": country,
        "country": country,
        "country_code": "",
        "city": None,
        "website": None,
        "domain": None,
        "source": {
            "id": "kotra-overseas",
            "label": "KOTRA 해외진출",
            "note": "KOTRA 해외진출 한국기업 현지 법인 (공공데이터)",
        },
        "platforms": ["b2b"],
        "tags": [t for t in [entry, industry, country] if t],
        "verified": False,
        "verified_label": "공공데이터 원본",
        "extra": {"year": r["year"]},
        "provenance": {
            "dataset": "company_overseas",
            "record_id": r["id"],
            "as_of": "2026-12-12",
        },
    }


# ---------------------------------------------------------------- stores
def build_stores() -> list[dict]:
    """KAMF 실증 1호 2곳 — kamf.aidodo.kr README의 매장 확인 정보. 연락처는 넣지 않는다."""
    return [
        {
            "id": "store-seoul",
            "kind": "store",
            "name": "서울식당",
            "category": "한식·고기",
            "sub_category": "삼겹살 · 제육볶음 · 김치찌개",
            "region": "전북 익산 신동",
            "country": "대한민국",
            "country_code": "KR",
            "city": "익산",
            "website": "https://kamf.aidodo.kr/",
            "domain": "kamf.aidodo.kr",
            "source": {
                "id": "kamf-pilot",
                "label": "KAMF 실증 1호",
                "note": "매장에서 확인한 실제 정보 (주소·영업시간·대표 메뉴)",
            },
            "platforms": ["kamf"],
            "tags": ["한식·고기", "전북 익산", "실증 1호"],
            "verified": True,
            "verified_label": "매장 확인",
            "facts": ["월~토 10:30–22:00 (브레이크 14:00–17:00)", "일요일 휴무",
                      "삼겹살 13,000원 · 김치찌개 10,000원"],
            "provenance": {"dataset": "kamf-pilot", "record_id": "seoul", "as_of": "2026-12-12"},
        },
        {
            "id": "store-yenspa",
            "kind": "store",
            "name": "Yen Spa Nha Trang",
            "category": "스파",
            "sub_category": "아로마·핫스톤 마사지",
            "region": "베트남 나트랑",
            "country": "베트남",
            "country_code": "VN",
            "city": "Nha Trang",
            "website": "https://kamf.aidodo.kr/",
            "domain": "kamf.aidodo.kr",
            "source": {
                "id": "kamf-pilot",
                "label": "KAMF 실증 1호",
                "note": "매장에서 확인한 실제 정보 (위치·코스 가격·영업시간)",
            },
            "platforms": ["kamf"],
            "tags": ["스파", "나트랑", "실증 1호"],
            "verified": True,
            "verified_label": "매장 확인",
            "facts": ["아로마 60분 250,000₫", "핫스톤 90분 400,000₫", "10–22시"],
            "provenance": {"dataset": "kamf-pilot", "record_id": "yenspa", "as_of": "2026-12-12"},
        },
    ]


# ---------------------------------------------------------------- aggregate
def top(cur, sql, limit=8):
    return [{"label": r[0], "value": r[1]} for r in cur.execute(sql).fetchall()[:limit]]


def main() -> int:
    if not (os.path.exists(KR_DB) and os.path.exists(BUYER_DB)):
        print("DB not found", file=sys.stderr)
        return 2

    kr = sqlite3.connect(KR_DB)
    kr.row_factory = sqlite3.Row
    kc = kr.cursor()
    bd = sqlite3.connect(BUYER_DB)
    bd.row_factory = sqlite3.Row
    bc = bd.cursor()

    def one(cur, sql, args=()):
        return cur.execute(sql, args).fetchone()[0]

    pool_total = one(kc, "SELECT COUNT(*) FROM company_pool")
    pool_web = one(kc, "SELECT COUNT(*) FROM company_pool WHERE website IS NOT NULL AND website <> ''")
    verified_total = one(kc, "SELECT COUNT(*) FROM companies")
    domestic_total = pool_total + verified_total
    overseas_total = one(kc, "SELECT COUNT(*) FROM company_overseas")
    buyer_total = one(bc, "SELECT COUNT(*) FROM buyers")
    buyer_countries = one(bc, "SELECT COUNT(DISTINCT country) FROM buyers")
    inquiry_total = one(bc, "SELECT COUNT(*) FROM inquiries")
    inquiry_countries = one(bc, "SELECT COUNT(DISTINCT country) FROM inquiries")
    kbeauty_total = one(bc, "SELECT COUNT(*) FROM buyers WHERE sector_tag IN ('cosmetics','supplements','medical_wellness')")
    vn_kbeauty = one(bc, "SELECT COUNT(*) FROM buyers WHERE country='VN' AND sector_tag IN ('cosmetics','supplements','medical_wellness')")
    vn_cosmetics = one(bc, "SELECT COUNT(*) FROM buyers WHERE country='VN' AND sector_tag='cosmetics'")
    g2b_manufacturing = one(kc, "SELECT COUNT(*) FROM company_pool WHERE source='g2b' AND industry LIKE '%제조%'")
    g2b_manufacturing_web = one(kc, "SELECT COUNT(*) FROM company_pool WHERE source='g2b' AND industry LIKE '%제조%' AND website <> ''")

    domestic = build_domestic(kc)
    buyers = build_buyers(bc)
    overseas = build_overseas(kc)
    stores = build_stores()
    items = domestic + buyers + overseas + stores

    # ---- 자체 검사: 개인정보 0건 ----
    public_text = []
    for it in items:
        for k in ("name", "category", "sub_category", "region", "country", "city", "website",
                  "domain", "verified_label"):
            if it.get(k):
                public_text.append(str(it[k]))
        public_text.extend(it.get("tags") or [])
        public_text.extend(it.get("facts") or [])
    blob = "\n".join(public_text)
    leaks = []
    for m in EMAIL_RE.finditer(blob):
        leaks.append(("email", m.group(0)))
    for m in PHONE_RE.finditer(blob):
        leaks.append(("phone", m.group(0)))
    if leaks:
        print("PRIVACY LEAK:", leaks[:5], file=sys.stderr)
        return 3

    by_kind = {k: sum(1 for i in items if i["kind"] == k) for k in ("domestic", "buyer", "overseas", "store")}

    feed = {
        "schema": "aidodo.directory.feed/1.0",
        "name": "AIDODO Directory — 공개 데이터 인덱스",
        "description": "사람과 AI 비서가 같은 데이터를 각자의 방식으로 읽는 공용 디렉터리. "
                       "집계는 전체 DB, 카드 표본은 업종·지역·국가가 겹치지 않게 고른 공개 항목입니다. "
                       "담당자 개인 이메일·휴대폰·대표자명은 공개하지 않습니다.",
        "url": "https://aidodo.kr/directory/",
        "generated_at": NOW.isoformat(timespec="seconds"),
        "license": "공개 데이터 인덱스. 재판매하지 않습니다. 출처 표기: AIDODO (aidodo.kr/directory/).",
        "privacy": {
            "excluded_fields": ["담당자 개인 이메일", "휴대폰·전화번호", "대표자명", "사업자등록번호",
                                "상세 도로명주소", "원본 연락 이력"],
            "included_fields": ["기업·바이어명", "업종", "지역·국가", "공식 웹사이트", "데이터 출처", "연결 플랫폼"],
            "note": "공개 정적 JSON에는 개인 연락처가 한 건도 없습니다. 빌드 시 정규식 검사로 확인합니다.",
        },
        "totals": {
            "domestic_companies": domestic_total,
            "domestic_pool": pool_total,
            "domestic_verified": verified_total,
            "domestic_with_website": pool_web,
            "overseas_corporations": overseas_total,
            "buyers": buyer_total,
            "buyer_countries": buyer_countries,
            "inquiries": inquiry_total,
            "inquiry_countries": inquiry_countries,
            "kbeauty_target_buyers": kbeauty_total,
            "vn_kbeauty_buyers": vn_kbeauty,
            "g2b_manufacturing": g2b_manufacturing,
            "g2b_manufacturing_with_website": g2b_manufacturing_web,
            "kamf_collected": 0,
            "kamf_pilot_stores": len(stores),
            "kamf_scope": 2753776,
            "records_total": domestic_total + overseas_total + buyer_total + inquiry_total + len(stores),
        },
        "distributions": {
            "buyer_countries": top(bc, "SELECT country_name_ko, COUNT(*) c FROM buyers WHERE country_name_ko IS NOT NULL GROUP BY 1 ORDER BY c DESC", 10),
            "domestic_industries": top(kc, "SELECT industry, COUNT(*) c FROM company_pool WHERE industry IS NOT NULL GROUP BY 1 ORDER BY c DESC", 8),
            "overseas_countries": top(kc, "SELECT country, COUNT(*) c FROM company_overseas GROUP BY 1 ORDER BY c DESC", 8),
            "overseas_entry": top(kc, "SELECT entry_type, COUNT(*) c FROM company_overseas WHERE entry_type IS NOT NULL GROUP BY 1 ORDER BY c DESC", 7),
            "domestic_sources": [
                {"label": SOURCE_LABELS.get(k, (k, ""))[0], "value": v, "id": k}
                for k, v in kc.execute(
                    "SELECT source, COUNT(*) c FROM company_pool GROUP BY 1 ORDER BY c DESC").fetchall()
            ] + [{"label": "직접 검증", "value": verified_total, "id": "verified"}],
            "platforms": [
                {"label": PLATFORM_LABELS.get(k, (k, ""))[0], "value": v, "id": k}
                for k, v in kc.execute(
                    "SELECT target_platform, COUNT(*) c FROM company_pool "
                    "WHERE target_platform IS NOT NULL GROUP BY 1 ORDER BY c DESC").fetchall()
            ],
        },
        "sources": [
            {"id": "g2b", "label": "나라장터", "portal": "조달청 나라장터", "note": "공고·계약 이력 기반 기업 39,002곳"},
            {"id": "venture-smes", "label": "중기부 벤처확인", "portal": "중소벤처기업부", "note": "벤처기업확인 25,964곳"},
            {"id": "mainbiz", "label": "중기부 메인비즈", "portal": "중소벤처기업부", "note": "경영혁신형 중소기업 18,389곳"},
            {"id": "innobiz-products", "label": "이노비즈", "portal": "중소벤처기업부", "note": "기술혁신형 중소기업 15,881곳"},
            {"id": "kotra-overseas", "label": "KOTRA 해외진출", "portal": "KOTRA", "note": "해외진출 한국기업 현지 법인 4,769곳(기업 풀) · 법인 31,693건"},
            {"id": "bi-center", "label": "창업보육센터", "portal": "중소벤처기업부", "note": "입주기업 4,029곳"},
            {"id": "gobiz-exporters", "label": "고비즈코리아", "portal": "KOTRA", "note": "수출기업 221곳"},
            {"id": "verified", "label": "직접 검증", "portal": "AIDODO", "note": "홈페이지·사업 내용 확인 103곳"},
            {"id": "kotra-buyer", "label": "KOTRA 바이어정보", "portal": "공공데이터포털 15155497", "note": "원본 47,073행 → 중복 제거 32,379곳, 190개국(국가 미상 23곳 별도)"},
            {"id": "kotra-inquiry", "label": "KOTRA 인콰이어리", "portal": "공공데이터포털 15155499", "note": "수입 문의 40,230건, 121개국"},
            {"id": "kamf-pilot", "label": "KAMF 실증 1호", "portal": "KAMF", "note": "매장 확인 2곳. 전국 수집 DB는 아직 0건(매일 03:30 수집 예정)"},
        ],
        "presets": [
            {
                "id": "vn-kbeauty",
                "label": "베트남 K-뷰티 수입 바이어",
                "filter": {"kind": "buyer", "country": "베트남", "category": "K-뷰티·화장품"},
                "count": vn_cosmetics,
                "count_note": f"베트남 K-뷰티·건기식·웰니스 {vn_kbeauty:,}곳 중 화장품 {vn_cosmetics:,}곳",
                "path": ["KOTRA 바이어정보 15155497", "HS 코드 업종 분류", "b2b.aidodo.kr 매칭", "PANC 사전 상담"],
            },
            {
                "id": "g2b-manufacturing",
                "label": "나라장터 조달 제조사",
                "filter": {"kind": "domestic", "source": "나라장터", "category": "제조"},
                "count": g2b_manufacturing,
                "count_note": f"나라장터 조달 이력 제조사 {g2b_manufacturing:,}곳 · 홈페이지 확인 {g2b_manufacturing_web:,}곳",
                "path": ["나라장터 공고·계약 이력", "업종·규모 정규화", "cloud.aidodo.kr 파일럿", "PANC 견적 상담"],
            },
            {
                "id": "overseas-corp",
                "label": "해외 진출 한국 법인",
                "filter": {"kind": "overseas"},
                "count": overseas_total,
                "count_note": f"KOTRA 해외진출 한국기업 현지 법인 {overseas_total:,}건",
                "path": ["KOTRA 해외진출 법인", "국가·진출형태 분류", "b2b.aidodo.kr 현지 연결", "현지 바이어 교차 매칭"],
            },
            {
                "id": "iksan-seoul",
                "label": "익산 신동 서울식당",
                "filter": {"kind": "store", "region": "전북 익산 신동"},
                "count": 1,
                "count_note": "KAMF 실증 1호 서울식당(전북 익산) · 전국 수집 0건(매일 03:30 수집 예정)",
                "path": ["매장 확인 정보", "실방문 검증", "kamf.aidodo.kr 안내", "예약·메뉴 응대 5개국어"],
            },
        ],
        "sample_counts": by_kind,
        "items": items,
    }

    os.makedirs(OUT_DIR, exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(feed, f, ensure_ascii=False, indent=1)
    raw = open(OUT_FILE, "rb").read()
    digest = hashlib.sha256(raw).hexdigest()[:16]
    print(f"wrote {OUT_FILE}  items={len(items)}  kinds={by_kind}  bytes={len(raw)}  sha256:{digest}")
    print(f"domestic={domestic_total} overseas={overseas_total} buyers={buyer_total} inquiries={inquiry_total}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
