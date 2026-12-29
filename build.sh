#!/bin/sh
# Mevcut imzalı Chrome uzantısını kullanarak Debian paketini yeniden oluşturur.
# Rebuild the Debian package using the existing signed Chrome extension.
set -eu
cd "$(dirname "$0")"
crx=package/usr/share/chrome-metin-secimi/eklenti.crx

# Fail if the source files and signed CRX no longer correspond.
python3 - "$crx" <<'PY'
from pathlib import Path
import json
import sys
import zipfile

source = Path("extension")
with zipfile.ZipFile(sys.argv[1]) as archive:
    invalid = archive.testzip()
    if invalid:
        raise SystemExit("Invalid CRX member: " + invalid)
    archive_files = {item.filename for item in archive.infolist() if not item.is_dir()}
    source_files = {p.relative_to(source).as_posix() for p in source.rglob("*") if p.is_file()}
    if archive_files != source_files:
        raise SystemExit("Extension source file list differs from signed CRX.")
    for name in sorted(archive_files):
        if archive.read(name) != (source / name).read_bytes():
            raise SystemExit("Source differs from signed CRX: " + name)
    extension_version = json.loads(archive.read("manifest.json"))["version"]

control = dict(
    line.split(": ", 1)
    for line in Path("package/DEBIAN/control").read_text().splitlines()
    if line and not line.startswith(" ") and ": " in line
)
manifest = json.loads(Path("package/usr/share/google-chrome/extensions/kljolblcepfjflmaidjjmnlogddoobnm.json").read_text())
if manifest["external_version"] != extension_version:
    raise SystemExit("CRX and browser registration versions differ.")
print("Signed CRX matches extension source and browser registration: " + extension_version)
print("Debian package version: " + control["Version"])
PY

# GitHub may not preserve executable modes for uploaded files; correct them
# in a temporary build tree without changing the checked-out source.
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT HUP INT TERM
cp -a package/. "$tmp/"
find "$tmp" -type d -exec chmod 0755 {} +
find "$tmp" -type f -exec chmod 0644 {} +
chmod 0755 "$tmp/DEBIAN/postinst" "$tmp/DEBIAN/postrm" \
    "$tmp/usr/lib/chrome-metin-secimi/dispatch" "$tmp/usr/lib/chrome-metin-secimi/notice"
# Parse control fields directly because this is an unpacked package tree.
name=$(sed -n 's/^Package: //p' "$tmp/DEBIAN/control")
version=$(sed -n 's/^Version: //p' "$tmp/DEBIAN/control")
arch=$(sed -n 's/^Architecture: //p' "$tmp/DEBIAN/control")
mkdir -p dist
dpkg-deb --root-owner-group --build "$tmp" "dist/${name}_${version}_${arch}.deb"
sha256sum "dist/${name}_${version}_${arch}.deb"
