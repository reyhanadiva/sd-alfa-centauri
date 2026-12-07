"""Proses SEMUA foto guru sekaligus: cocokkan nama file ke daftar guru, potong latar, perbarui data.

Pakai:
  python3 scripts/guru_batch.py "/path/ke/foto-guru" "Data_Guru_dan_Karyawan.xlsx" [--dry-run] [--force]

- Foto bernama seperti di folder SharePoint: "NN Nama, Gelar.JPG" (nomor di depan dan gelar diabaikan).
- Nama dicocokkan ke daftar di spreadsheet (lewat src/content/guru-data.ts) dengan toleransi ejaan:
  "Mustofakillah" ~ "Musthofakillah", "Gilang Yudha" ~ "Gilang Nugraha Yudha". Hasil yang ragu dilaporkan, tidak dipakai.
- Subfolder dua orang (mis. "Pak Ihza dan Bu Tria") TIDAK diproses otomatis karena isinya foto DSC tanpa nama:
  pilih fotonya lalu jalankan scripts/guru_portrait.py satu per satu.
- Folder "bu nita dan bu sela" dilewati (permintaan sekolah).
- Foto yang sudah punya potret dilewati, kecuali --force.
- Setelah selesai, guru-data.ts dibuat ulang (scripts/guru_data.py) supaya foto langsung tampil.
"""
import argparse
import difflib
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images" / "guru"
DATA = ROOT / "src" / "content" / "guru-data.ts"
SKIP_DIRS = {"bu nita dan bu sela"}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z ]+", " ", s).strip()


def slug(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", norm(name.split(",")[0])).strip("-")


def people() -> dict[str, str]:
    names = re.findall(r'name: "([^"]+)"', DATA.read_text())
    return {slug(n): n.split(",")[0] for n in names}


def file_name(p: Path) -> str:
    base = re.sub(r"^\d+\s*", "", p.stem)  # buang nomor urut
    return base.split(",")[0].strip()


def match(name: str, ppl: dict[str, str]) -> tuple[str | None, float, str]:
    n = norm(name)
    best, score = None, 0.0
    for s, full in ppl.items():
        f = norm(full)
        r = difflib.SequenceMatcher(None, n, f).ratio()
        a, b = set(n.split()), set(f.split())
        if a and a <= b and len(a) >= 2:  # semua kata di nama file ada di nama lengkap
            r = max(r, 0.9)
        if r > score:
            best, score = s, r
    verdict = "ok" if score >= 0.86 else "ragu" if score >= 0.7 else "tidak ada"
    return best, score, verdict


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("xlsx")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    ppl = people()
    files = sorted(p for p in Path(a.folder).iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png") and not p.name.upper().startswith("DSC"))
    done, doubt, none = [], [], []
    for p in files:
        s, sc, v = match(file_name(p), ppl)
        if v == "ok":
            done.append((p, s, sc))
        elif v == "ragu":
            doubt.append((p, s, sc))
        else:
            none.append(p)
    print(f"{len(files)} foto bernama: {len(done)} cocok, {len(doubt)} ragu, {len(none)} tidak ada di daftar\n")
    for p, s, sc in doubt:
        print(f"  RAGU  {p.name}  ~ {ppl[s]} ({sc:.2f})  -> tidak diproses; cek manual")
    for p in none:
        print(f"  LEWAT {p.name} (tidak ada di daftar TP ini)")
    dirs = [d for d in Path(a.folder).iterdir() if d.is_dir()]
    for d in dirs:
        print(f"  FOLDER {d.name}: {'dilewati (permintaan sekolah)' if d.name.lower() in SKIP_DIRS else 'pilih foto manual (guru_portrait.py)'}")
    if a.dry_run:
        for p, s, sc in done:
            print(f"  OK    {p.name} -> {s}.webp ({sc:.2f})")
        return
    pairs = []
    for p, s, sc in done:
        dst = OUT / f"{s}.webp"
        if dst.exists() and not a.force:
            print(f"ada   {s}")
            continue
        pairs += [str(p), str(dst)]
    fail = []
    if pairs:
        # satu proses untuk semua foto (model segmentasi & wajah dimuat sekali)
        r = subprocess.run([sys.executable, str(ROOT / "scripts" / "guru_portrait.py"), *pairs], capture_output=True, text=True)
        for line in r.stdout.splitlines():
            print(line)
            if line.startswith("GAGAL"):
                fail.append(line)
        if r.returncode:
            fail.append(r.stderr.strip()[-300:])
    subprocess.run([sys.executable, str(ROOT / "scripts" / "guru_data.py"), a.xlsx], check=True)
    if fail:
        print("\nGAGAL:\n" + "\n".join(fail))
    print("\nLangkah berikut: python3 /home/claude/tools/contact.py 'public/images/guru/*.webp' cek.png  (periksa semua potret)")


if __name__ == "__main__":
    main()
