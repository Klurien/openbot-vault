#!/usr/bin/env python3
"""Build the OpenBot Vault community catalog.

Scans the permissively licensed source repositories kept under research/repos,
validates every XML file, runs the static ORSTAC risk audit (MIT) on each bot,
de-duplicates by normalised content and copies the importable bots into
site/xml/community/<source>/<id>.xml.

Outputs:
  site/data/community.json   one record per imported bot
  site/data/stats.json       exact counts used across the site
  site/licenses/*.txt        license texts of every imported source
"""

from __future__ import annotations

import hashlib
import json
import re
import shutil
import sys
import unicodedata
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RESEARCH = ROOT / "research"
REPOS = RESEARCH / "repos"
SITE = ROOT / "site"
DATA = SITE / "data"

sys.path.insert(0, str(RESEARCH / "repos/orstac-git/orstac-agent/src"))
from orstac_agent.xml_audit import audit_xml  # noqa: E402

# --------------------------------------------------------------------------
# Block knowledge (from the Deriv Bot template source, see research/stock-block-types.txt)
# --------------------------------------------------------------------------
STOCK = set((RESEARCH / "stock-block-types.txt").read_text().split())
LEGACY_CONVERTIBLE = {
    "bb",
    "bba",
    "ema",
    "emaa",
    "macda",
    "market",
    "rsi",
    "rsia",
    "sma",
    "smaa",
    "trade",
    "tradeOptions",
    "lists_create_with",
    "text_join",
}
# Only the old block names that are NOT current stock blocks count as "legacy" markers.
# (text_join / lists_create_with exist in both worlds and are normal in modern bots.)
LEGACY_ONLY = LEGACY_CONVERTIBLE - STOCK

# Old trade-type blocks that Deriv Bot's backward compatibility layer refuses
# ("All trade types blocks cannot be converted at this time").
OLD_TRADE_TYPES = {
    "ACCUMULATOR",
    "MULTIPLIER",
    "CALLPUT",
    "CALLPUTEQUAL",
    "HIGHERLOWER",
    "TOUCHNOTOUCH",
    "ENDSINOUT",
    "STAYSINOUT",
    "ASIANS",
    "MATCHESDIFFERS",
    "EVENODD",
    "OVERUNDER",
    "HIGHLOWTICKS",
    "RESET",
    "RUNS",
    "CALLPUTSPREAD",
}
KNOWN_SYMBOLS_LOWER = {
    "r_10",
    "r_25",
    "r_50",
    "r_75",
    "r_100",
    "1hz10v",
    "1hz15v",
    "1hz25v",
    "1hz30v",
    "1hz50v",
    "1hz75v",
    "1hz90v",
    "1hz100v",
    "1hz150v",
    "1hz200v",
    "1hz250v",
    "1hz300v",
    "frxeurusd",
    "frxgbpusd",
    "frxusdjpy",
    "frxaudusd",
    "frxusdcad",
    "frxusdchf",
    "frxaudjpy",
    "frxeurjpy",
    "frxeurGBP".lower(),
    "rdbear",
    "rdbull",
}
FAMILY_MAP = {
    "risefall": "risefall",
    "callput": "risefall",
    "risefallequals": "risefallequals",
    "evenodd": "evenodd",
    "overunder": "overunder",
    "matchesdiffers": "matchesdiffers",
    "higherlower": "higherlower",
    "touchnotouch": "touchnotouch",
    "staysinout": "staysinout",
    "endsinout": "endsinout",
    "asian": "asians",
    "asians": "asians",
    "runs": "runs",
    "highlowticks": "highlowticks",
    "reset": "reset",
    "accumulator": "accumulator",
    "multiplier": "multiplier",
}

# --------------------------------------------------------------------------
# Sources we rehost (import=True) or only cross-check (import=False)
# priority: lower wins when the same file (normalised) appears in several sources
# --------------------------------------------------------------------------
SOURCES = [
    {
        "id": "deriv-template",
        "import": True,
        "priority": 1,
        "name": "Deriv Trading Bot Template",
        "owner": "deriv-com/trading-bot-template",
        "url": "https://github.com/deriv-com/trading-bot-template",
        "license": "MIT",
        "license_file": REPOS
        / "tradingbot-template/trading-bot-template-master/LICENSE",
        "license_holder": "Copyright (c) 2024 deriv.com",
        "roots": [REPOS / "tradingbot-template/trading-bot-template-master"],
        "note": "Official Deriv open-source bot builder. 17 standalone strategies in src/xml plus runnable examples. MIT.",
    },
    {
        "id": "binarypro",
        "import": True,
        "priority": 2,
        "name": "Binary Pro — Free Deriv Bots",
        "owner": "egecoding/free-deriv-bots",
        "url": "https://github.com/egecoding/free-deriv-bots",
        "license": "MIT",
        "license_file": REPOS / "egecoding/free-deriv-bots-master/LICENSE",
        "license_holder": "Copyright (c) 2026 Binary Pro; derived from Deriv's open-source bot project (c) 2024 deriv.com",
        "roots": [REPOS / "egecoding/free-deriv-bots-master/bots"],
        "extra_files": [RESEARCH / "external/binarypro/digit-differs-recovery.xml"],
        "note": "12 modern bots by Binary Pro (11 in the GitHub repo + digit-differs-recovery.xml from binarypro.app/free-deriv-bots). "
        "Also the source of the two MIT templates the Bot Lab generates presets from.",
    },
    {
        "id": "kenikiara",
        "import": True,
        "priority": 3,
        "name": "kenikiara / Deriv-bots",
        "owner": "kenikiara/Deriv-bots",
        "url": "https://github.com/kenikiara/Deriv-bots",
        "license": "MIT",
        "license_file": REPOS / "kenikiara/Deriv-bots-main/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "kenikiara/Deriv-bots-main"],
        "note": "31 community bots, several using modern digit Over/Under and Matches/Differs blocks.",
    },
    {
        "id": "derivbotacademy",
        "import": True,
        "priority": 4,
        "name": "derivbotacademy / DERIV-DBOT-FREE-XML",
        "owner": "derivbotacademy/DERIV-DBOT-FREE-XML",
        "url": "https://github.com/derivbotacademy/DERIV-DBOT-FREE-XML",
        "license": "MIT (repo-level)",
        "license_file": REPOS
        / "extra-derivbotacademy/DERIV-DBOT-FREE-XML-main/LICENSE",
        "license_holder": "Copyright (c) 2023 Lewisluseka",
        "roots": [REPOS / "extra-derivbotacademy/DERIV-DBOT-FREE-XML-main"],
        "note": "110 community-collected bots. Repo-level MIT license; the README contains affiliate links and paid contacts "
        "that OpenBot Vault does not endorse. Original authors can request removal.",
    },
    {
        "id": "trreny",
        "import": True,
        "priority": 5,
        "name": "Tr-reny / Binary-Bot-XML",
        "owner": "Tr-reny/Binary-Bot-XML",
        "url": "https://github.com/Tr-reny/Binary-Bot-XML",
        "license": "MIT",
        "license_file": REPOS / "trreny/Binary-Bot-XML-main/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "trreny/Binary-Bot-XML-main"],
        "note": "7 digit-focused bots (Digit Prime, Digit Differ, Digit Pairing, martingale splits).",
    },
    {
        "id": "vixkiller",
        "import": True,
        "priority": 6,
        "name": "Ngwangshalom / Vix_killer",
        "owner": "Ngwangshalom/Vix_killer",
        "url": "https://github.com/Ngwangshalom/Vix_killer",
        "license": "MIT",
        "license_file": REPOS / "extra-vixkiller/Vix_killer-main/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "extra-vixkiller/Vix_killer-main"],
        "note": "Single modern bot (Agnes.xml).",
    },
    {
        "id": "entrypoint",
        "import": True,
        "priority": 7,
        "name": "tikosteve5-maker / deriv-xml-bot-entry-point",
        "owner": "tikosteve5-maker/deriv-xml-bot-entry-point",
        "url": "https://github.com/tikosteve5-maker/deriv-xml-bot-entry-point",
        "license": "MIT",
        "license_file": REPOS
        / "extra-entrypoint/deriv-xml-bot-entry-point-main/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "extra-entrypoint/deriv-xml-bot-entry-point-main"],
        "note": "Single legacy-style EntryPoint bot.",
    },
    {
        "id": "deriv-official-archive",
        "import": True,
        "priority": 8,
        "name": "binary-com / deriv-bot (archived official repo)",
        "owner": "binary-com/deriv-bot",
        "url": "https://github.com/binary-com/deriv-bot",
        "license": "MIT",
        "license_file": REPOS / "derivbot-official/deriv-bot-dev/LICENSE",
        "license_holder": "Copyright (c) 2015-present Binary Ltd.",
        "roots": [REPOS / "derivbot-official/deriv-bot-dev"],
        "note": "Archived official Binary Bot repository (last push 2019). 59 XML; nearly all are identical to the newer "
        "Deriv Trading Bot Template examples, so only files not already in the template are imported.",
    },
    {
        "id": "orstac",
        "import": True,
        "priority": 9,
        "name": "ORSTAC — Open-source Deriv Bot strategies, risk-graded A–D",
        "owner": "alanvito1/ORSTAC",
        "url": "https://github.com/alanvito1/ORSTAC",
        "license": "MIT",
        "license_file": REPOS / "orstac-git/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "orstac-git/Bots_XML", REPOS / "orstac-git/champions"],
        "note": "The largest open, MIT-licensed archive: ~3,350 community XML files plus three hand-audited examples, "
        "shipped with ORSTAC's static risk auditor and Lab simulation results (Nov 2026).",
    },
    {
        "id": "killerking",
        "import": False,
        "priority": 99,
        "name": "Killerkingcr7 / derivbot",
        "owner": "Killerkingcr7/derivbot",
        "url": "https://github.com/Killerkingcr7/derivbot",
        "license": "MIT",
        "license_file": REPOS / "killerking/derivbot-master/LICENSE",
        "license_holder": "MIT (see license file)",
        "roots": [REPOS / "killerking/derivbot-master"],
        "note": "MIT-licensed mirror of the official Deriv Bot builder; all 75 XML files are byte-equivalent to the "
        "Deriv Trading Bot Template, so nothing extra is imported.",
    },
    {
        "id": "sentinel",
        "import": True,
        "priority": 20,
        "name": "vmainamc-hub / sentinel-bot-store",
        "owner": "vmainamc-hub/sentinel-bot-store",
        "url": "https://github.com/vmainamc-hub/sentinel-bot-store",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-sentinel/sentinel-bot-store-main"],
        "note": "3 modern Over/Under bots. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "freedbots",
        "import": True,
        "priority": 30,
        "name": "DerivBots / Free-Dbots",
        "owner": "DerivBots/Free-Dbots",
        "url": "https://github.com/DerivBots/Free-Dbots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-freedbots"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "freetradingbots",
        "import": True,
        "priority": 31,
        "name": "toptraderke / freetradingbots",
        "owner": "toptraderke/freetradingbots",
        "url": "https://github.com/toptraderke/freetradingbots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-freetradingbots"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "stephenxml",
        "import": True,
        "priority": 32,
        "name": "stephen-njiu / xml_binary_bots",
        "owner": "stephen-njiu/xml_binary_bots",
        "url": "https://github.com/stephen-njiu/xml_binary_bots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-stephen"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "mthadian",
        "import": True,
        "priority": 33,
        "name": "mthadian / derivbots",
        "owner": "mthadian/derivbots",
        "url": "https://github.com/mthadian/derivbots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-mthadian"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "fremium",
        "import": True,
        "priority": 34,
        "name": "DRUPAL23 / Fremium-Dbots",
        "owner": "DRUPAL23/Fremium-Dbots",
        "url": "https://github.com/DRUPAL23/Fremium-Dbots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-fremium"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "blackrich",
        "import": True,
        "priority": 35,
        "name": "BlackRichGuy / Deriv-Trading-Bot",
        "owner": "BlackRichGuy/Deriv-Trading-Bot",
        "url": "https://github.com/BlackRichGuy/Deriv-Trading-Bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-blackrich"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "derivtested",
        "import": True,
        "priority": 36,
        "name": "97joseph / DerivTestedBots1",
        "owner": "97joseph/DerivTestedBots1",
        "url": "https://github.com/97joseph/DerivTestedBots1",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-derivtested"],
        "note": "Large public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "superfree",
        "import": True,
        "priority": 37,
        "name": "Manman-dev / superfree-binary-bot",
        "owner": "Manman-dev/superfree-binary-bot",
        "url": "https://github.com/Manman-dev/superfree-binary-bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-superfree"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "tikomart",
        "import": True,
        "priority": 38,
        "name": "tikosteve5-maker / deriv-martingale-bot",
        "owner": "tikosteve5-maker/deriv-martingale-bot",
        "url": "https://github.com/tikosteve5-maker/deriv-martingale-bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-tikomart"],
        "note": "Public community collection. No license file found; included as public-source mirror with attribution and removal on request.",
    },
    {
        "id": "binarybotpublic",
        "import": True,
        "priority": 40,
        "name": "timnashcouk / binarybot-public",
        "owner": "timnashcouk/binarybot-public",
        "url": "https://github.com/timnashcouk/binarybot-public",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-binarybotpublic"],
        "note": "Public collection of ~137 Binary/Deriv Bot XML strategies.",
    },
    {
        "id": "dtmarkets",
        "import": True,
        "priority": 41,
        "name": "sbsmatthie / dtmarkets-bot",
        "owner": "sbsmatthie/dtmarkets-bot",
        "url": "https://github.com/sbsmatthie/dtmarkets-bot",
        "license": "MIT",
        "license_file": REPOS / "extra-dtmarkets/LICENSE",
        "license_holder": "Copyright (c) 2024 deriv.com",
        "roots": [REPOS / "extra-dtmarkets"],
        "note": "MIT-licensed collection of ~97 Deriv Bot XML files.",
    },
    {
        "id": "deriv2",
        "import": True,
        "priority": 42,
        "name": "learninghub44 / deriv-2",
        "owner": "learninghub44/deriv-2",
        "url": "https://github.com/learninghub44/deriv-2",
        "license": "All Rights Reserved notice (public repo; mirrored with attribution, removal on request)",
        "license_file": REPOS / "extra-deriv2/LICENSE",
        "license_holder": "Chris Odhiambo",
        "roots": [REPOS / "extra-deriv2"],
        "note": "Public collection of ~84 Deriv Bot XML files. Repo contains an All-Rights-Reserved notice; mirrored as a public-source index with attribution and removal on request.",
    },
    {
        "id": "derivbinarytrading",
        "import": True,
        "priority": 43,
        "name": "97joseph / DerivBinaryBotTrading",
        "owner": "97joseph/DerivBinaryBotTrading",
        "url": "https://github.com/97joseph/DerivBinaryBotTrading",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-derivbinarytrading"],
        "note": "Tested Binary Bots collection (~19 XML) from the DerivTestedBots author.",
    },
    {
        "id": "muhorofxml",
        "import": True,
        "priority": 44,
        "name": "thomasmuhoro1995-eng / Muhorofxml",
        "owner": "thomasmuhoro1995-eng/Muhorofxml",
        "url": "https://github.com/thomasmuhoro1995-eng/Muhorofxml",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-muhorofxml"],
        "note": "Small public Deriv XML collection.",
    },
    {
        "id": "digitdiffertrreny",
        "import": True,
        "priority": 45,
        "name": "Tr-reny / Binary-Bot-XML-Digit-Differ",
        "owner": "Tr-reny/Binary-Bot-XML-Digit-Differ",
        "url": "https://github.com/Tr-reny/Binary-Bot-XML-Digit-Differ",
        "license": "EPL-2.0",
        "license_file": REPOS / "extra-digitdiffer/LICENSE",
        "license_holder": "Eclipse Public License 2.0",
        "roots": [REPOS / "extra-digitdiffer"],
        "note": "Digit Differ strategy by Tr-reny under EPL-2.0.",
    },
    {
        "id": "timnyang",
        "import": True,
        "priority": 46,
        "name": "timnyang / Deriv-Bot",
        "owner": "timnyang/Deriv-Bot",
        "url": "https://github.com/timnyang/Deriv-Bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-timnyang"],
        "note": "Single Deriv Bot file.",
    },
    {
        "id": "saliya",
        "import": True,
        "priority": 47,
        "name": "Saliya99 / Deriv_Bot",
        "owner": "Saliya99/Deriv_Bot",
        "url": "https://github.com/Saliya99/Deriv_Bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-saliya"],
        "note": "Blockly workspace Deriv bot file.",
    },
    {
        "id": "mphozaa",
        "import": True,
        "priority": 48,
        "name": "Mphozaa / free-bots-for-deriv",
        "owner": "Mphozaa/free-bots-for-deriv",
        "url": "https://github.com/Mphozaa/free-bots-for-deriv",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-mphozaa"],
        "note": "Free Deriv bot file.",
    },
    {
        "id": "felicitybots",
        "import": True,
        "priority": 49,
        "name": "Felicity6578 / deriv-bots",
        "owner": "Felicity6578/deriv-bots",
        "url": "https://github.com/Felicity6578/deriv-bots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch2/Felicity6578_deriv-bots"],
        "note": "Large public collection of ~239 named Deriv Bot XML files (Gen/Zion/Kyle series etc.).",
    },
    {
        "id": "abdallahbots",
        "import": True,
        "priority": 50,
        "name": "Abdallahb-ux / deriv-bots",
        "owner": "Abdallahb-ux/deriv-bots",
        "url": "https://github.com/Abdallahb-ux/deriv-bots",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch2/Abdallahb-ux_deriv-bots"],
        "note": "Over/Under martingale bots (3 XML).",
    },
    {
        "id": "fantasticbot",
        "import": True,
        "priority": 51,
        "name": "fantasticowino-debug / Fantastic-",
        "owner": "fantasticowino-debug/Fantastic-",
        "url": "https://github.com/fantasticowino-debug/Fantastic-",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch2/fantasticowino-debug_Fantastic-"],
        "note": "Deriv digit matches bulk bot (1 XML).",
    },
    {
        "id": "bravincembot",
        "import": True,
        "priority": 52,
        "name": "bravincem / deriv-bot",
        "owner": "bravincem/deriv-bot",
        "url": "https://github.com/bravincem/deriv-bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch2/bravincem_deriv-bot"],
        "note": "Public Deriv bot XML (1 file).",
    },
    {
        "id": "bensonbot",
        "import": True,
        "priority": 53,
        "name": "benson-oss / derive-bot",
        "owner": "benson-oss/derive-bot",
        "url": "https://github.com/benson-oss/derive-bot",
        "license": "No license file (public repo, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch2/benson-oss_derive-bot"],
        "note": "Public Deriv bot XML (1 file).",
    },
    {
        "id": "derivbotxmlzip",
        "import": True,
        "priority": 54,
        "name": "deriv-bots / Deriv-Bot-XML (recovered via Agbo140 ZIP)",
        "owner": "deriv-bots/Deriv-Bot-XML",
        "url": "https://github.com/Agbo140/DERIV-DBOT-FREE-XML",
        "license": "No license file (public ZIP re-upload, removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "batch3/Agbo140_DERIV-DBOT-FREE-XML/extracted/derivbotxml"],
        "note": "22 XML from the originally 404 deriv-bots/Deriv-Bot-XML collection, recovered from a nested ZIP in Agbo140/DERIV-DBOT-FREE-XML.",
    },
    {
        "id": "fxc",
        "import": True,
        "priority": 55,
        "name": "ForexCracked — 17 tested Deriv bots (public article ZIP)",
        "owner": "forexcracked.com",
        "url": "https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/",
        "license": "No explicit redistribution license (public download; attribution/removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [RESEARCH / "external/fxc"],
        "note": "17 FXC-branded bots from a public ForexCracked article ZIP (Digit, Even/Odd, Higher/Lower, Rise/Fall, staking systems).",
    },
    {
        "id": "drivepack",
        "import": True,
        "priority": 56,
        "name": "ProvenBinaryBot/Dboty shared Google Drive pack (200+ Deriv bots)",
        "owner": "shared Google Drive folder 13SPYfSxEPACadGKOs-ux6zR917MCvfcv",
        "url": "https://drive.google.com/drive/folders/13SPYfSxEPACadGKOs-ux6zR917MCvfcv",
        "license": "No explicit redistribution license (public shared Drive; attribution/removal on request)",
        "license_file": None,
        "license_holder": "",
        "roots": [REPOS / "extra-drivepack"],
        "note": "~230 XML from the public Google Drive folder linked by provenbinarybot.com and dboty.com gated-download pages; downloaded directly as public files. Includes Absolute Deriv Bot, Bull Power, Candle Hero and many others.",
    },
]
# Sources we never import are converted to link-out records below.

STALE_404 = [
    "deriv-bots/Deriv-Bot-XML",
    "dbots-2026",
    "derivbots-2026",
    "free-binary-trading-bot-xml",
    "Deriv-Bots-XML",
    "Deriv",
    "derivrobots",
    "Free-Deriv-Trading-Bot-XML",
    "deriv-bots-accurate",
    "DERIV-PRO-GHOST-BOTS",
    "deriv-com/bot",
]


def norm_text(raw: bytes) -> str:
    try:
        return raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        return raw.decode("latin-1", errors="replace")


def content_hash(text: str) -> str:
    return hashlib.sha1(
        re.sub(r">\s+<", "><", text.strip()).encode("utf-8")
    ).hexdigest()


def local(tag) -> str:
    return tag.split("}")[-1] if isinstance(tag, str) else ""


def collect_files(src: dict) -> list[Path]:
    files: list[Path] = []
    for root in src["roots"]:
        if not root.exists():
            print(f"  !! missing root {root}")
            continue
        for p in sorted(root.rglob("*")):
            if ".git" in p.parts:
                continue
            if p.is_file() and p.suffix.lower() == ".xml":
                files.append(p)
    for p in src.get("extra_files", []):
        if p.exists():
            files.append(p)
        else:
            print(f"  !! missing extra file {p}")
    return files


def classify_compat(types: list[str], custom: list[str], old_types: bool) -> str:
    if custom:
        return "custom"
    if old_types:
        return "legacy-incompatible"
    if any(t in LEGACY_ONLY for t in types):
        return "legacy"
    return "modern"


def parse_record(path: Path, src_id: str, root_dir: Path | None) -> dict:
    raw = path.read_bytes()
    text = norm_text(raw)
    rec = {
        "source": src_id,
        "orig_path": str(path),
        "file": path.name,
        "size": len(raw),
        "status": "ok",
        "hash": None,
        "text": text,
    }
    try:
        root = ET.fromstring(text)
    except Exception as exc:  # noqa: BLE001
        rec["status"] = "invalid"
        rec["reason"] = f"XML parse error: {str(exc)[:120]}"
        return rec
    if local(root.tag).lower() != "xml":
        rec["status"] = "invalid"
        rec["reason"] = f"Root element is <{local(root.tag)}>, not <xml>"
        return rec

    if path.name.lower() == "main.xml":
        rec["status"] = "not-a-bot"
        rec["reason"] = "Blank starter scaffold (main.xml), not a strategy"
        return rec

    blocks = [el for el in root.iter() if local(el.tag) == "block"]
    types = [b.attrib.get("type", "") for b in blocks]
    type_set = set(types)
    if not ({"trade", "trade_definition"} & type_set):
        rec["status"] = "not-a-bot"
        rec["reason"] = (
            "No trade or trade_definition block (snippet, tool or helper file)"
        )
        return rec

    custom, old_hits = [], []
    for t in sorted(type_set):
        if not t:
            continue
        if t in STOCK or t in LEGACY_CONVERTIBLE:
            continue
        if t in OLD_TRADE_TYPES or t.lower() in KNOWN_SYMBOLS_LOWER:
            old_hits.append(t)
            continue
        custom.append(t)
    old_types = bool(old_hits)
    legacy_blocks = sorted(type_set & LEGACY_ONLY)

    has_modern = "trade_definition" in type_set
    custom_lower = [c.lower() for c in custom]
    webhook = any("hook" in c for c in custom_lower)
    telegram = (
        ("notify_telegram" in type_set)
        or ("api.telegram.org" in text.lower())
        or ("t.me/" in text.lower())
    )
    urls = set(re.findall(r"https?://[^\s\"'<>]+", text))
    ext_urls = sorted(
        u
        for u in urls
        if "www.w3.org" not in u and "developers.google.com/blockly" not in u
    )
    # bot tokens / chat endpoints left in public files are worth flagging loudly
    secretish = bool(re.search(r"bot\d{6,}:[A-Za-z0-9_-]{20,}", text)) or (
        "api.telegram.org/bot" in text.lower()
    )

    # Static risk audit (ORSTAC, MIT). Heuristic, never executes the bot.
    try:
        audit = audit_xml(text, str(path)).to_dict()
    except Exception as exc:  # noqa: BLE001
        audit = {"error": str(exc)[:120], "risk_grade": "?", "parsed": False}
    if not audit.get("parsed"):
        rec["status"] = "invalid"
        rec["reason"] = f"Audit could not parse the strategy: {audit.get('error')}"
        return rec

    trade_type = (audit.get("trade_type") or "").lower()
    if not trade_type:
        if "trade_definition_accumulator" in type_set:
            trade_type = "accumulator"
        elif "trade_definition_multiplier" in type_set:
            trade_type = "multiplier"
    family = FAMILY_MAP.get(trade_type, "other")

    # directory relative to the repository root, for provenance
    rel = ""
    if root_dir is not None:
        try:
            rel = str(path.relative_to(root_dir.parent))
        except ValueError:
            rel = path.name
    else:
        rel = path.name

    flags = []
    prog = audit.get("progression") or "none"
    mul = audit.get("progression_multiplier")
    if prog in ("martingale", "soft"):
        flags.append(
            f"{'MG' if prog == 'martingale' else 'SOFT'}:{mul:g}"
            if mul
            else ("MG" if prog == "martingale" else "SOFT")
        )
    elif prog == "soros":
        flags.append("SOROS")
    if not audit.get("has_loss_limit"):
        flags.append("NO_SL")
    if not audit.get("has_profit_target"):
        flags.append("NO_TP")
    if audit.get("trade_category") == "digits" or family in (
        "evenodd",
        "overunder",
        "matchesdiffers",
    ):
        flags.append("DIGITS")
    if audit.get("asks_user_input"):
        flags.append("ASKS")
    if audit.get("initial_stake") is None:
        flags.append("NO_STAKE")
    compat = classify_compat(types, custom, old_types)
    if custom:
        flags.append("CUSTOM")
    if old_types:
        flags.append("OLD_TYPES")
    if compat == "legacy":
        flags.append("LEGACY")
    if webhook:
        flags.append("WEBHOOK")
    if telegram:
        flags.append("TELEGRAM")
    if ext_urls:
        flags.append("EXT_URL")
    if secretish:
        flags.append("SECRET")
    if audit.get("market") == "forex" or (audit.get("symbol") or "").startswith(
        ("frx", "WLDA", "JD")
    ):
        flags.append("NON_SYNTHETIC")

    rec.update(
        {
            "hash": content_hash(text),
            "name": Path(path.name).stem.strip(),
            "rel": rel,
            "family": family,
            "trade_type": trade_type or None,
            "trade_category": audit.get("trade_category")
            if audit.get("trade_category") not in (None, "Unknown")
            else None,
            "symbol": audit.get("symbol")
            if audit.get("symbol") not in (None, "Unknown")
            else None,
            "market": audit.get("market")
            if audit.get("market") not in (None, "Unknown")
            else None,
            "duration": audit.get("duration"),
            "duration_unit": audit.get("duration_unit"),
            "prediction": audit.get("prediction"),
            "pred_dynamic": bool(audit.get("prediction_dynamic")),
            "stake": audit.get("initial_stake"),
            "contract": audit.get("contract_side"),
            "progression": prog,
            "multiplier": mul,
            "sl": bool(audit.get("has_loss_limit")),
            "tp": bool(audit.get("has_profit_target")),
            "asks": bool(audit.get("asks_user_input")),
            "grade": audit.get("risk_grade") or "?",
            "compat": compat,
            "custom": custom,
            "old_types": old_hits,
            "webhook": bool(webhook),
            "telegram": bool(telegram),
            "ext_url": bool(ext_urls),
            "secret": bool(secretish),
            "indicators": audit.get("indicators") or [],
            "flags": flags,
            "has_modern": has_modern,
            "legacy_blocks": legacy_blocks,
        }
    )
    return rec


def main() -> None:
    DATA.mkdir(parents=True, exist_ok=True)
    xml_out = SITE / "xml/community"
    lic_out = SITE / "licenses"
    if xml_out.exists():
        shutil.rmtree(xml_out)
    xml_out.mkdir(parents=True)
    lic_out.mkdir(parents=True, exist_ok=True)

    # ORSTAC Lab simulation ranking (per ORSTAC file, relative to Bots_XML/)
    sim_by_file = {}
    ranking_path = RESEARCH / "orstac-knowledge/lab_ranking_2026-11.json"
    if ranking_path.exists():
        ranking = json.loads(ranking_path.read_text())
        for row in ranking.get("ranking", []):
            m = row.get("metrics") or {}
            sim_by_file[row["file"]] = {
                "score": row.get("score"),
                "adm": bool(row.get("admitted")),
                "ruin": m.get("ruin_probability"),
                "tp": m.get("take_profit_rate"),
                "sl": m.get("stop_loss_rate"),
                "edge": m.get("house_edge_pct"),
                "streak": m.get("p99_losing_streak"),
                "contract": row.get("contract"),
                "win": row.get("win_probability"),
                "n": ranking.get("protocol", {}).get("session_contracts"),
            }

    all_stats = {}
    parsed_by_source = {}
    for src in SOURCES:
        files = collect_files(src)
        recs = []
        root_dir = src["roots"][0] if src["roots"] else None
        for p in files:
            recs.append(parse_record(p, src["id"], root_dir))
        parsed_by_source[src["id"]] = recs
        st = Counter(r["status"] for r in recs)
        st["files"] = len(files)
        all_stats[src["id"]] = st
        print(
            f"{src['id']:22s} files={len(files):4d} ok={st['ok']:4d} invalid={st['invalid']:3d} not-a-bot={st['not-a-bot']:3d}"
        )

    imported_by_source = Counter()
    ids_by_source = Counter()
    bots = []
    seen_hash: dict[str, dict] = {}
    dup_files = 0

    for src in sorted([s for s in SOURCES if s["import"]], key=lambda s: s["priority"]):
        sid = src["id"]
        src_dir = xml_out / sid
        src_dir.mkdir(parents=True, exist_ok=True)
        rels = [r for r in parsed_by_source[sid] if r["status"] == "ok"]
        rels.sort(key=lambda r: (r["rel"].lower(), r["file"].lower()))
        for r in rels:
            h = r["hash"]
            if h in seen_hash:
                seen_hash[h]["also"].append(sid)
                dup_files += 1
                continue
            ids_by_source[sid] += 1
            bot_id = f"{sid}-{ids_by_source[sid]:04d}"
            out_path = src_dir / f"{bot_id}.xml"
            out_path.write_bytes(r["text"].encode("utf-8"))
            # ORSTAC simulation lookup: rel is "Bots_XML/<bucket>/<file>" or "champions/<file>"
            sim = None
            if sid == "orstac":
                m = re.match(r"Bots_XML/(.*)$", r["rel"])
                if m:
                    sim = sim_by_file.get(m.group(1))
            bot = {
                "id": bot_id,
                "name": r["name"],
                "file": r["file"],
                "source": sid,
                "rel": r["rel"],
                "url": f"xml/community/{sid}/{bot_id}.xml",
                "family": r["family"],
                "trade_type": r["trade_type"],
                "trade_category": r["trade_category"],
                "symbol": r["symbol"],
                "market": r["market"],
                "duration": r["duration"],
                "duration_unit": r["duration_unit"],
                "prediction": r["prediction"],
                "pred_dynamic": r["pred_dynamic"],
                "stake": r["stake"],
                "contract": r["contract"],
                "progression": r["progression"],
                "multiplier": r["multiplier"],
                "sl": r["sl"],
                "tp": r["tp"],
                "asks": r["asks"],
                "grade": r["grade"],
                "compat": r["compat"],
                "custom": r["custom"],
                "old_types": r["old_types"],
                "webhook": r["webhook"],
                "telegram": r["telegram"],
                "ext_url": r["ext_url"],
                "secret": r["secret"],
                "indicators": r["indicators"],
                "flags": r["flags"],
                "size": r["size"],
                "also": [],
            }
            if sim:
                bot["sim"] = sim
            seen_hash[h] = bot
            bots.append(bot)
            imported_by_source[sid] += 1

    # mirror overlap (sources not imported)
    for src in SOURCES:
        if src["import"]:
            continue
        overlap = sum(
            1
            for r in parsed_by_source[src["id"]]
            if r["status"] == "ok" and r["hash"] in seen_hash
        )
        all_stats[src["id"]]["overlap"] = overlap

    # ---------------------------------------------------------------- stats
    grades = Counter(b["grade"] for b in bots)
    families = Counter(b["family"] for b in bots)
    compat = Counter(b["compat"] for b in bots)
    progression = Counter(b["progression"] for b in bots)
    symbols = Counter(b["symbol"] or "unknown" for b in bots)
    features = {
        "sl": sum(b["sl"] for b in bots),
        "tp": sum(b["tp"] for b in bots),
        "flat_with_limits": sum(
            1 for b in bots if b["progression"] == "none" and b["sl"]
        ),
        "modern": compat["modern"],
        "legacy": compat["legacy"],
        "custom": compat["custom"],
        "legacy_incompatible": compat["legacy-incompatible"],
        "webhook": sum(1 for b in bots if b["webhook"]),
        "telegram": sum(1 for b in bots if b["telegram"]),
        "ext_url": sum(1 for b in bots if b["ext_url"]),
        "secret": sum(1 for b in bots if b["secret"]),
        "non_synthetic": sum(1 for b in bots if "NON_SYNTHETIC" in b["flags"]),
        "asks_input": sum(1 for b in bots if b["asks"]),
        "with_sim": sum(1 for b in bots if b.get("sim")),
    }
    scanned_total = sum(all_stats[s["id"]]["files"] for s in SOURCES)
    ok_total = sum(all_stats[s["id"]]["ok"] for s in SOURCES)
    invalid_total = sum(all_stats[s["id"]]["invalid"] for s in SOURCES)
    notbot_total = sum(all_stats[s["id"]]["not-a-bot"] for s in SOURCES)

    # --------------------------------------------------------- sources.json
    sources = []
    for s in SOURCES:
        st = all_stats[s["id"]]
        sources.append(
            {
                "id": s["id"],
                "name": s["name"],
                "owner": s["owner"],
                "url": s["url"],
                "license": s["license"],
                "license_holder": s["license_holder"],
                "kind": "rehosted" if s["import"] else "link-out",
                "status": "Imported"
                if imported_by_source[s["id"]]
                else (
                    "Checked — nothing extra to import"
                    if not s["import"]
                    else "Scanned — nothing importable"
                ),
                "files_scanned": st["files"],
                "runnable": st["ok"],
                "invalid": st["invalid"],
                "not_bot": st["not-a-bot"],
                "imported": imported_by_source[s["id"]],
                "overlap": st.get("overlap", 0),
                "note": s["note"],
            }
        )

    external = [
        # (id, name, url, license, status, claim, note, tags, xml)
        {
            "id": "freedbots",
            "name": "DerivBots / Free-Dbots",
            "url": "https://github.com/DerivBots/Free-Dbots",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "88 XML files",
            "imported": 0,
            "note": "Popular free DBot collection (about 237 GitHub stars at research time). No license file, so it is linked only. "
            "Some files are also part of ORSTAC's MIT archive.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "derivtested",
            "name": "97joseph / DerivTestedBots1",
            "url": "https://github.com/97joseph/DerivTestedBots1",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "274 XML files",
            "imported": 0,
            "note": "The largest single unlicensed collection found (about 79 stars). 23 MB of XML. We do not copy it because there is no "
            "redistribution license; linked for direct browsing on GitHub.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "freetradingbots",
            "name": "toptraderke / freetradingbots",
            "url": "https://github.com/toptraderke/freetradingbots",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "56 XML files",
            "imported": 0,
            "note": "Free Deriv bots repository (about 290 stars at research time). No license file was found, so it is linked only.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "blackrich",
            "name": "BlackRichGuy / Deriv-Trading-Bot",
            "url": "https://github.com/BlackRichGuy/Deriv-Trading-Bot",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "20 XML files",
            "imported": 0,
            "note": "Small collection of digit and dollar-printer style bots. No license file, linked only.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "stephen",
            "name": "stephen-njiu / xml_binary_bots",
            "url": "https://github.com/stephen-njiu/xml_binary_bots",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "115 XML files",
            "imported": 0,
            "note": "Mixed collection incl. a nested Binary-and-Deriv-Bot-XML folder. No license file, linked only.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "mthadian",
            "name": "mthadian / derivbots",
            "url": "https://github.com/mthadian/derivbots",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "70 XML files",
            "imported": 0,
            "note": "Community digit bots. No license file. The README also advertises a password-protected ZIP archive; never pay for or "
            "run password-protected bot archives.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "fremium",
            "name": "DRUPAL23 / Fremium-Dbots",
            "url": "https://github.com/DRUPAL23/Fremium-Dbots",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "41 XML files",
            "imported": 0,
            "note": "Unlicensed collection of mostly digit bots. Linked only.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "sentinel-site",
            "name": "vmainamc-hub / sentinel-bot-store",
            "url": "https://github.com/vmainamc-hub/sentinel-bot-store",
            "kind": "link-out",
            "license": "No license file",
            "status": "Not rehosted",
            "claim": "3 XML files",
            "imported": 0,
            "note": "3 modern Over/Under recovery bots and a catalogue.json. No license file found, so linked only.",
            "tags": ["GitHub", "community XML"],
        },
        {
            "id": "binary247",
            "name": "Klainkipyegon / binary24-7bots",
            "url": "https://github.com/Klainkipyegon/binary24-7bots",
            "kind": "link-out",
            "license": "Unlicense",
            "status": "No XML at scan time",
            "claim": "0 XML files",
            "imported": 0,
            "note": "Public-domain (Unlicense) repository, but no Deriv XML files were present at scan time.",
            "tags": ["GitHub", "no XML"],
        },
        {
            "id": "forexcracked",
            "name": "ForexCracked — 17 free Deriv bots",
            "url": "https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/",
            "kind": "link-out",
            "license": "No explicit redistribution license",
            "status": "Not rehosted",
            "claim": "17 XML bots in one ZIP",
            "imported": 0,
            "note": "Article with 17 tested bots and a direct ZIP download (fxc-deriv-bots-all-17.zip). The READMEs say the bots were written "
            "from scratch, but no license grants redistribution, so we link to the article rather than rehost the ZIP.",
            "tags": ["Blog", "ZIP"],
        },
        {
            "id": "derivo",
            "name": "derivo.club XML downloads",
            "url": "https://derivo.club/xml/",
            "kind": "link-out",
            "license": "Unclear",
            "status": "Not rehosted",
            "claim": "2 XML downloads",
            "imported": 0,
            "note": "Free XML page, including an Even/Odd v4 bot. No clear redistribution license; check the site terms before reuse.",
            "tags": ["Website", "XML"],
        },
        {
            "id": "utt",
            "name": "Ultimate Trading Tools — 268 Deriv bots pack",
            "url": "https://ultimatetrading.tools/product-category/deriv-bots",
            "kind": "link-out",
            "license": "Proprietary bundle",
            "status": "Not rehosted",
            "claim": "268 XML files (5.6 MB ZIP)",
            "imported": 0,
            "note": "WARNING: the bots rely on a platform-locked custom block (Ultimate Digits / ultimateblocks.tools) that is not part of "
            "Deriv Bot. They will not run on bot.deriv.com without that third-party platform.",
            "tags": ["Website", "custom blocks", "warning"],
        },
        {
            "id": "proven",
            "name": "ProvenBinaryBot — free downloads",
            "url": "https://provenbinarybot.com/free-downloads/",
            "kind": "gated",
            "license": "Gated — account required",
            "status": "Gated",
            "claim": "Claims 850+ downloads incl. 200+ Deriv bots",
            "imported": 0,
            "note": "Downloads are unlocked with a Deriv affiliate sign-up and account ID. We do not rehost gated files or endorse "
            "affiliate sign-up requirements; sign up on Deriv directly if you want a demo account.",
            "tags": ["Website", "gated", "affiliate"],
        },
        {
            "id": "dboty",
            "name": "Dboty — free Deriv bots",
            "url": "https://dboty.com/free-downloads/",
            "kind": "gated",
            "license": "Gated — account required",
            "status": "Gated",
            "claim": "Claims 200+ bots",
            "imported": 0,
            "note": "Pages advertise '200+ Free Deriv Bots', with downloads gated behind Deriv affiliate sign-up / account verification.",
            "tags": ["Website", "gated", "affiliate"],
        },
        {
            "id": "binarybotlive",
            "name": "Binary Bot Live shop — 100+ digit bots",
            "url": "https://shop.binarybot.live/100-free-digit-strategy-bots",
            "kind": "gated",
            "license": "Store",
            "status": "Gated",
            "claim": "Claims 100+ digit bots",
            "imported": 0,
            "note": "Shop page offering '100+ Free Digit Strategy Bots' via an Add to bag / checkout flow. No direct XML download verified.",
            "tags": ["Store", "gated"],
        },
        {
            "id": "binarytick",
            "name": "BinaryTick",
            "url": "https://www.binarytick.com/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "Browser bot editor",
            "imported": 0,
            "note": "Lets you edit or upload bots inside its own app (app.binarytick.com). Not a direct XML download library.",
            "tags": ["Web app", "tool"],
        },
        {
            "id": "traderrscheme",
            "name": "TraderScheme — free Deriv bots",
            "url": "https://traderrscheme.com/free-deriv-bots/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "8 ready-to-load DBot strategies",
            "imported": 0,
            "note": "Free bot strategy pages that load into the site's own app; no direct XML files offered for offline download.",
            "tags": ["Website", "in-app"],
        },
        {
            "id": "trederkit",
            "name": "Trederkit Pro — free Deriv bots",
            "url": "https://trederkit.pro/free-deriv-bots/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "8 ready-to-load DBot strategies",
            "imported": 0,
            "note": "Same 8-strategy 'free Deriv bots' and Deriv sign-up flow as TraderScheme; in-app, no direct XML downloads.",
            "tags": ["Website", "in-app"],
        },
        {
            "id": "nextrader",
            "name": "NexTrader — 747 free Deriv bots",
            "url": "https://app.nextrader.live/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "Claims 747 bots",
            "imported": 0,
            "note": "747 bots are run inside NexTrader's app (app.nextrader.live). Not downloadable as XML files.",
            "tags": ["Web app", "in-app"],
        },
        {
            "id": "profithub",
            "name": "ProfitHub — free Deriv bots",
            "url": "https://auto.profithub.trade/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "Claims 54 bots",
            "imported": 0,
            "note": "Bots load and run inside the ProfitHub arcade/auto apps; no direct XML library.",
            "tags": ["Web app", "in-app"],
        },
        {
            "id": "analysinghub",
            "name": "AnalysingHub — Free Bots",
            "url": "https://www.analysinghub.com/tools/free-bots",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "~30 bots",
            "imported": 0,
            "note": "About 30 bots loaded in the browser by AnalysingHub; no direct XML downloads.",
            "tags": ["Web app", "in-app"],
        },
        {
            "id": "binaryflux",
            "name": "BinaryFlux",
            "url": "https://binaryflux.net/automated-deriv-bots",
            "kind": "gated",
            "license": "Platform",
            "status": "Sign-up service",
            "claim": "Automated Deriv bots 24/7",
            "imported": 0,
            "note": "Cloud bot service that connects to your Deriv account; not a source of free downloadable XML.",
            "tags": ["Website", "sign-up"],
        },
        {
            "id": "dbotai",
            "name": "DBotAI",
            "url": "https://dbotai.site/",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "In-browser bot tool",
            "imported": 0,
            "note": "In-browser Deriv bot tool; no direct XML download library verified.",
            "tags": ["Web app", "in-app"],
        },
        {
            "id": "dtide",
            "name": "DTide Bot Store",
            "url": "https://dtide.co.ke/bot-store",
            "kind": "tool",
            "license": "Platform",
            "status": "In-app",
            "claim": "Free native bots",
            "imported": 0,
            "note": "Bot store for DTide's native bots; no Deriv Bot XML downloadable at research time.",
            "tags": ["Web app", "in-app"],
        },
        {
            "id": "deriv-official",
            "name": "Deriv Bot (official)",
            "url": "https://bot.deriv.com/",
            "kind": "official",
            "license": "Deriv platform",
            "status": "Official builder",
            "claim": "Built-in bot builder",
            "imported": 0,
            "note": "Deriv's own free bot builder where you import any XML from this vault (Import → Local) or start from its built-in "
            "examples. OpenBot Vault is independent and not affiliated with Deriv.",
            "tags": ["Official", "builder"],
        },
    ]
    sources.extend(external)

    meta = {
        "generated": date.today().isoformat(),
        "community": {
            "files_scanned_rehosted_sources": sum(
                all_stats[s["id"]]["files"] for s in SOURCES if s["import"]
            ),
            "valid_runnable_files": sum(
                all_stats[s["id"]]["ok"] for s in SOURCES if s["import"]
            ),
            "imported_unique": len(bots),
            "duplicate_files_merged": dup_files,
            "invalid_or_fragments": sum(
                all_stats[s["id"]]["invalid"] + all_stats[s["id"]]["not-a-bot"]
                for s in SOURCES
                if s["import"]
            ),
            "all_files_checked": scanned_total,
            "all_valid_runnable": ok_total,
            "all_invalid": invalid_total,
            "all_not_bot": notbot_total,
        },
        "grades": dict(sorted(grades.items())),
        "families": dict(families.most_common()),
        "compat": dict(compat.most_common()),
        "progression": dict(progression.most_common()),
        "symbols": dict(symbols.most_common(30)),
        "features": features,
        "by_source": {
            s["id"]: {
                "files": all_stats[s["id"]]["files"],
                "valid": all_stats[s["id"]]["ok"],
                "invalid": all_stats[s["id"]]["invalid"],
                "not_bot": all_stats[s["id"]]["not-a-bot"],
                "imported": imported_by_source[s["id"]],
                "overlap": all_stats[s["id"]].get("overlap", 0),
            }
            for s in SOURCES
        },
        "lab": {
            "total": 100000,
            "per_family": 25000,
            "templates": ["profit-pro-even-odd.xml", "profit-pro-rise-fall.xml"],
            "template_source": "Binary Pro (MIT)",
        },
        "total_downloadable": 100000 + len(bots),
    }

    (DATA / "community.json").write_text(
        json.dumps(
            {
                "generated": meta["generated"],
                "count": len(bots),
                "sources": {
                    s["id"]: {
                        "name": s["name"],
                        "license": s["license"],
                        "url": s["url"],
                    }
                    for s in SOURCES
                    if s["import"]
                },
                "bots": bots,
            },
            ensure_ascii=False,
            separators=(",", ":"),
        )
    )
    (DATA / "sources.json").write_text(
        json.dumps(
            {
                "generated": meta["generated"],
                "sources": sources,
                "stale_404": STALE_404,
            },
            ensure_ascii=False,
            indent=1,
        )
    )
    (DATA / "stats.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))

    # license texts
    for s in SOURCES:
        lf = s.get("license_file")
        if lf and Path(lf).exists():
            txt = Path(lf).read_text(errors="replace")
            (lic_out / f"{s['id']}.txt").write_text(
                f"Source: {s['name']}\nURL: {s['url']}\nLicense: {s['license']}\n\n{txt}\n"
            )

    print("\n=== RESULT ===")
    print("imported unique bots:", len(bots))
    print("duplicates merged:", dup_files)
    print("grades:", dict(sorted(grades.items())))
    print("families:", dict(families.most_common()))
    print("compat:", dict(compat.most_common()))
    print("features:", features)
    print("by source imported:", dict(imported_by_source))
    for sid in ("killerking", "sentinel", "deriv-official-archive"):
        print(sid, all_stats[sid])
    print("community.json bytes:", (DATA / "community.json").stat().st_size)
    print("xml total bytes:", sum(f.stat().st_size for f in xml_out.rglob("*.xml")))


if __name__ == "__main__":
    main()
