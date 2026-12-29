import os
import pymupdf as fitz

# Ganti path ini ke folder tempat file PDF sertifikatmu disimpan
PDF_DIR = PDF_DIR = r"D:\sertifikat"
OUT_DIR = r"C:\projek mini web\public\certificates"

os.makedirs(OUT_DIR, exist_ok=True)

# Pemetaan kata kunci nama file PDF -> nama file output PNG
MAPPING = [
    ("aws", "aws-cloud.png"),
    ("kiro", "kiro-sdd.png"),
    ("java", "java.png"),
    ("kotlin", "kotlin.png"),
    ("android", "android-pemula.png"),
    ("machine learning", "machine-learning.png"),
    ("mobile", "mobile-dasar.png"),
    ("python", "python.png"),
    ("kompetensi", "financial-literacy.png"),
    ("ai learning", "ai-dasar.png"),
    ("pemrograman c", "bahasa-c.png"),
]

converted = 0
for filename in os.listdir(PDF_DIR):
    if not filename.lower().endswith(".pdf"):
        continue

    lower_name = filename.lower()
    target_name = None
    for keyword, out_file in MAPPING:
        if keyword in lower_name:
            target_name = out_file
            break

    if not target_name:
        print(f"[SKIP] Tidak ada mapping cocok untuk: {filename}")
        continue

    pdf_path = os.path.join(PDF_DIR, filename)
    out_path = os.path.join(OUT_DIR, target_name)

    doc = fitz.open(pdf_path)
    page = doc.load_page(0)  # Ambil halaman pertama saja
    pix = page.get_pixmap(dpi=150)  # Resolusi tajam tapi ukuran file ringan
    pix.save(out_path)
    doc.close()

    print(f"[OK] {filename} -> {target_name}")
    converted += 1

print(f"\nSelesai! {converted} sertifikat berhasil disimpan ke {OUT_DIR}")