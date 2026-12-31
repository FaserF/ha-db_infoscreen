"""Guard manifest.json version formatting and tag alignment."""

from __future__ import annotations

import json
import os
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = REPO_ROOT / "custom_components" / "db_infoscreen" / "manifest.json"
VERSION_RE = re.compile(r"^\d{4}\.\d{1,2}\.\d+(?:(?:a|b|rc|-dev)\d+)?$")


def test_manifest_version_format() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    version = manifest.get("version", "")
    assert VERSION_RE.match(version), f"Invalid manifest version: {version!r}"


def test_manifest_version_matches_release_tag() -> None:
    ref_name = os.environ.get("GITHUB_REF_NAME", "")
    if os.environ.get("GITHUB_REF_TYPE") != "tag" or not ref_name.startswith("v"):
        return
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    expected = ref_name.removeprefix("v")
    assert manifest.get("version") == expected, (
        f"manifest.json version {manifest.get('version')!r} does not match tag {ref_name!r}"
    )
