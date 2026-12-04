"""Buat src/content/guru-data.ts dari spreadsheet "Data Guru dan Karyawan SD Alfa Centauri".

Pemakaian:
  python3 scripts/guru_data.py "Data_Guru_dan_Karyawan.xlsx"

- Hanya kolom Nama dan Keterangan yang dibaca (tidak ada data pribadi lain).
- Sheet: Manajemen, Guru Kelas, Guru MP, Guru LSSC, Karyawan.
- Orang yang muncul dua kali di satu sheet digabung jadi satu kartu (jabatan disambung).
- Foto: dipasang hanya kalau public/images/guru/<slug>.webp sudah ada. Jalankan ulang skrip ini
  setiap kali ada foto baru (scripts/guru_portrait.py).
- Spreadsheet-nya sendiri TIDAK disimpan di repo.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "public" / "images" / "guru"
OUT = ROOT / "src" / "content" / "guru-data.ts"

# Singkatan di spreadsheet -> tulisan lengkap untuk situs
ROLE = {
    "QA": "Quality Assurance (QA)",
    "Wakasek Kurikulum": "Wakil Kepala Sekolah Bidang Kurikulum",
    "Staff Wk. Kurikulum": "Staf Wakasek Kurikulum",
    "Wakasek Kesiswaan": "Wakil Kepala Sekolah Bidang Kesiswaan",
    "Staff Wk. Kesiswaan": "Staf Wakasek Kesiswaan",
    "Wakasek Humas": "Wakil Kepala Sekolah Bidang Humas",
    "Staff Wk. Humas": "Staf Wakasek Humas",
    "Guru B.Indonesia": "Guru Bahasa Indonesia",
    "Guru PPKn dan IPA(S)": "Guru PPKn & IPAS (IPA)",
    "Guru IP(A)S": "Guru IPAS (IPS)",
    "Guru Seni dan Budaya": "Guru Seni & Budaya",
    "Keuangan": "Staf Keuangan",
    "Tata Usaha": "Staf Tata Usaha",
    "IT": "Staf IT",
}

# Karyawan dikelompokkan jadi pills
STAF_GROUP = {
    "Staf Keuangan": "tu", "Staf Tata Usaha": "tu",
    "Pustakawan": "it", "Tim Media": "it", "Staf IT": "it",
    "Caraka": "caraka", "Security": "security",
}


def clean_name(s: str) -> str:
    s = unicodedata.normalize("NFKC", str(s)).replace("\xa0", " ")
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r",\s*", ", ", s)
    # gelar diakhiri titik, seperti baris lain (mis. "S.Psi" -> "S.Psi.")
    if "," in s and not s.endswith("."):
        s += "."
    return s.replace("Psikolog.", "Psikolog")


def slug(name: str) -> str:
    base = name.split(",")[0]
    base = unicodedata.normalize("NFKD", base).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", base.lower()).strip("-")


def merge_roles(roles: list[str]) -> str:
    if len(roles) == 1:
        return roles[0]
    # "Guru PAI" + "Guru Tahsin & Tahfidz" -> "Guru PAI, Tahsin & Tahfidz"
    if all(r.startswith("Guru ") for r in roles):
        return "Guru " + ", ".join(r[5:] for r in roles)
    return ", ".join(roles)


def read(ws) -> list[dict]:
    rows, order = {}, []
    for r in ws.iter_rows(min_row=2, max_col=2, values_only=True):
        if not r[0]:
            continue
        name = clean_name(r[0])
        role = ROLE.get(str(r[1]).strip(), str(r[1]).strip())
        k = slug(name)
        if k not in rows:
            rows[k] = {"name": name, "roles": []}
            order.append(k)
        if role not in rows[k]["roles"]:
            rows[k]["roles"].append(role)
    out = []
    for k in order:
        p = {"name": rows[k]["name"], "role": merge_roles(rows[k]["roles"])}
        if (PHOTOS / f"{k}.webp").exists():
            p["photo"] = f"/images/guru/{k}.webp"
        out.append(p)
    return out


def main():
    wb = openpyxl.load_workbook(sys.argv[1], data_only=True, read_only=True)
    sheets = {ws.title.strip(): read(ws) for ws in wb.worksheets}
    karyawan = sheets["Karyawan"]
    staf = {g: [p for p in karyawan if STAF_GROUP.get(p["role"]) == g] for g in ("tu", "it", "caraka", "security")}
    lost = [p for p in karyawan if p["role"] not in STAF_GROUP]
    if lost:
        sys.exit(f"Jabatan karyawan belum dikelompokkan: {lost}")
    data = {
        "manajemen": sheets["Manajemen"],
        "guruKelas": sheets["Guru Kelas"],
        "guruMapel": sheets["Guru MP"],
        "guruLssc": sheets["Guru LSSC"],
        "stafTu": staf["tu"], "stafIt": staf["it"], "stafCaraka": staf["caraka"], "stafSecurity": staf["security"],
    }
    people = {slug(p["name"]) for v in data.values() for p in v}
    with_photo = {slug(p["name"]) for v in data.values() for p in v if "photo" in p}
    lines = [
        "// DIBUAT OTOMATIS oleh scripts/guru_data.py dari spreadsheet Data Guru dan Karyawan SD Alfa Centauri TP 2026/2027.",
        "// Jangan diedit tangan: ubah spreadsheet atau peta ROLE di skrip, lalu jalankan ulang.",
        f"// {len(people)} orang, {len(with_photo)} dengan foto.",
        "export type Person = { name: string; role: string; photo?: string };",
        "",
    ]
    for k, v in data.items():
        lines.append(f"export const {k}: Person[] = [")
        for p in v:
            body = ", ".join(f"{k2}: {json.dumps(v2, ensure_ascii=False)}" for k2, v2 in p.items())
            lines.append(f"  {{ {body} }},")
        lines.append("];")
        lines.append("")
    lines.append(f"export const totalOrang = {len(people)};")
    OUT.write_text("\n".join(lines) + "\n")
    print(f"{OUT.relative_to(ROOT)}: {len(people)} orang, {len(with_photo)} berfoto")
    for k, v in data.items():
        print(f"  {k}: {len(v)}")
    missing = sorted(people - with_photo)
    print("tanpa foto:", len(missing))


if __name__ == "__main__":
    main()
