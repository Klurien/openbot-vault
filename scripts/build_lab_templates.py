#!/usr/bin/env python3
"""Prepare the two flat-stake Lab templates from the MIT Binary Pro bots.

Source bots (MIT, (c) 2026 Binary Pro, derived from Deriv's open-source bot project):
  research/repos/egecoding/free-deriv-bots-master/bots/profit-pro-even-odd.xml
  research/repos/egecoding/free-deriv-bots-master/bots/profit-pro-rise-fall.xml

The originals use a capped recovery (multiply the stake after a loss, up to Max Stake).
For the Lab we remove that recovery branch entirely so the generated presets are
structurally flat-stake: after a loss the stake is untouched; after a win it is reset
to Base Stake. The unused "Recovery Multiplier" and "Max Stake" variables and their
initialisers are removed as well. Nothing else about the strategy logic changes.

Writes:
  site/lab/templates/even-odd.xml
  site/lab/templates/rise-fall.xml
"""

from __future__ import annotations

import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "research/repos/egecoding/free-deriv-bots-master/bots"
OUT = ROOT / "site/lab/templates"
XHTML = "http://www.w3.org/1999/xhtml"
ET.register_namespace("", XHTML)


def ln(tag: str) -> str:
    return tag.split("}")[-1]


def parent_map(root: ET.Element) -> dict[ET.Element, ET.Element]:
    return {c: p for p in root.iter() for c in p}


def find_by_id(root: ET.Element, block_id: str) -> ET.Element:
    for el in root.iter():
        if el.attrib.get("id") == block_id:
            return el
    raise KeyError(block_id)


def remove_chain_node(root: ET.Element, block_id: str) -> None:
    """Remove a block that sits in a <next> chain, re-linking its predecessor to its successor."""
    parents = parent_map(root)
    block = find_by_id(root, block_id)
    next_wrapper = parents[block]  # <next> that holds this block
    assert ln(next_wrapper.tag) == "next", f"{block_id} is not inside a <next> wrapper"
    grand = parents[next_wrapper]
    inner_next = block.find(f"{{{XHTML}}}next")
    if inner_next is None:
        grand.remove(next_wrapper)
        return
    # replace the children of the outer <next> with the children of the inner <next>
    for child in list(next_wrapper):
        next_wrapper.remove(child)
    for child in list(inner_next):
        inner_next.remove(child)
        next_wrapper.append(child)


def strip_recovery(src: Path, dst: Path, prefix: str) -> None:
    tree = ET.parse(src)
    root = tree.getroot()

    # 1. remove the <next> chain that starts the capped recovery after the Side flip
    parents = parent_map(root)
    flip = find_by_id(root, f"{prefix}FlipSide")
    flip_next = flip.find(f"{{{XHTML}}}next")
    assert flip_next is not None
    if_streak = flip_next.find(f"{{{XHTML}}}block")
    assert (
        if_streak is not None and if_streak.attrib.get("id") == f"{prefix}IfStreak"
    ), "unexpected loss branch structure"
    flip.remove(flip_next)

    # 2. remove the unused Recovery Multiplier / Max Stake initialisers from the init chain
    remove_chain_node(root, f"{prefix}InitRecoveryMul")
    remove_chain_node(root, f"{prefix}InitMaxStake")

    # 3. remove the unused variable declarations
    variables = root.find(f"{{{XHTML}}}variables")
    assert variables is not None
    for vid in (f"{prefix}RecoveryMul", f"{prefix}MaxStake"):
        for v in list(variables):
            if v.attrib.get("id") == vid:
                variables.remove(v)

    xml = ET.tostring(root, encoding="unicode")
    dst.write_text(xml + "\n", encoding="utf-8")
    # Tidy the indentation with xmllint when available (pure formatting, no semantic change)
    try:
        import subprocess

        pretty = subprocess.run(
            ["xmllint", "--format", str(dst)],
            capture_output=True,
            text=True,
            check=True,
        ).stdout
        if pretty.strip():
            dst.write_text(pretty, encoding="utf-8")
    except Exception as exc:  # noqa: BLE001
        print("  (xmllint not used:", exc, ")")
    print(f"wrote {dst} ({dst.stat().st_size} bytes) from {src.name}")

    # sanity: no recovery blocks remain
    text = dst.read_text()
    for needle in (
        f"{prefix}IfStreak",
        f"{prefix}RecoverMul",
        f"{prefix}RecoveryMul",
        f"{prefix}MaxStake",
        "Recovery Multiplier",
        "Max Stake",
    ):
        assert needle not in text, f"{needle} still present in {dst.name}"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    strip_recovery(SRC / "profit-pro-even-odd.xml", OUT / "even-odd.xml", "ppeo")
    strip_recovery(SRC / "profit-pro-rise-fall.xml", OUT / "rise-fall.xml", "pprf")


if __name__ == "__main__":
    main()
