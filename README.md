# DevSkill

Satu skill untuk menulis dan memeriksa software: kode, keamanan, UI, dan teks. Dibuat untuk Claude Code, dan folder skill-nya bisa dipakai di alat lain yang membaca `SKILL.md`.

Isinya digabung dan ditulis ulang dari delapan proyek terbuka. Aturan yang saling bertentangan sudah diselesaikan menjadi satu standar.

## Pasang

Sebagai plugin Claude Code:

```
/plugin marketplace add devaldicaliesta/DevSkill
/plugin install devskill@devskill
```

Atau salin foldernya saja, untuk semua proyek:

```bash
git clone https://github.com/devaldicaliesta/DevSkill.git && mkdir -p ~/.claude/skills && cp -r DevSkill/skills/devskill ~/.claude/skills/
```

Pilih salah satu, supaya skill tidak terpasang dua kali.

## Pakai

Minta seperti biasa, skill ini aktif sendiri saat pekerjaannya cocok:

- "tambahkan upload foto profil"
- "cek keamanan perubahan ini sebelum saya merge"
- "rapikan UI halaman order, jangan ubah layout-nya"
- "review kode terakhir"
- "tulis README untuk proyek ini"

Untuk memanggilnya langsung: `/devskill:devskill` (plugin) atau `/devskill` (folder yang disalin), diikuti permintaannya.

Review dan audit hanya menghasilkan laporan. Kode baru diubah kalau diminta.

## Isi

`SKILL.md` selalu dibaca. File lain dibuka hanya saat pekerjaannya menyentuh bidang itu, supaya hemat konteks.

| File di `skills/devskill/` | Isi |
| --- | --- |
| `SKILL.md` | Pengarah, aturan tetap, alur kerja, satu skala tingkat masalah |
| `references/code.md` | Perubahan terkecil yang tuntas, error, komentar, test, cara memperbaiki bug |
| `references/data-api.md` | API, query, migrasi, job, webhook, cache |
| `references/security.md` | Aturan aman saat menulis kode, termasuk fitur AI dan MCP |
| `references/security-review.md` | Cara memeriksa perubahan atau seluruh proyek, dan menyaring temuan palsu |
| `references/security-platform.md` | Next.js, Express, Laravel, Django, Supabase, Firebase, CI, container, cloud |
| `references/ui-design.md` | Arah desain, tipografi, warna, ciri tampilan generik, dashboard, redesign |
| `references/ui-pages.md` | Landing page dan halaman publik menurut tujuan pengunjung |
| `references/ui-quality.md` | State, form, keyboard, kontras, layar kecil, animasi, kecepatan |
| `references/writing.md` | Teks UI, README, commit, menyunting tulisan (Indonesia dan Inggris) |
| `references/review.md` | Code review |
| `scripts/contrast.py` | Menghitung kontras warna, cukup Python tanpa paket tambahan |

## Diambil dari mana

| Sumber | Yang diambil | Yang sengaja ditinggal |
| --- | --- | --- |
| [ECC](https://github.com/affaan-m/ECC) | Urutan verifikasi, penanganan error, API, migrasi, saringan sebelum melapor | Ratusan skill dan hook lain, target coverage 80%, batas baris per fungsi |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Metode audit, syarat sebuah temuan, pemeriksaan kedua, default framework | Mesin audit dengan puluhan sampai ratusan agent |
| [anti-slop](https://github.com/miqdadbadjuber/anti-slop) | Ciri UI generik, kebersihan komentar, mobile, aksesibilitas, larangan data palsu | Pertanyaan mode di tiap sesi, alat kloning piksel |
| [Agentic-Bug-Hunter](https://github.com/awarexone/Agentic-Bug-Hunter) | Saringan temuan palsu, CI, MCP, pola IDOR dan race | Alat serangan: tebak password, pencarian kredensial, bypass WAF, pengintaian |
| [ponytail](https://github.com/DietrichGebert/ponytail) | Kode sesedikit mungkin tetapi tuntas, format review | Papan tugas, webhook, alur PR otomatis |
| [no-ai-slop](https://github.com/petergyang/no-ai-slop) | Menyunting tanpa menghilangkan gaya penulis | |
| [Impeccable](https://github.com/pbakaus/impeccable) | Jenis layar, standar minimum, state, animasi, audit UI | Program terpisah yang harus diunduh, katalog arah desain |
| [Hallmark](https://github.com/Nutlope/hallmark) | Susunan halaman menurut tujuan pengunjung, materi asli dulu, tingkat redesign | Tema siap pakai, stempel di CSS, pustaka foto, linter bawaannya |

Pola tulisan generik berbahasa Indonesia serta bagian Next.js, Laravel, FastAPI, dan Firebase adalah tambahan, bukan dari sumber di atas.

## Aturan yang bertentangan dan pilihannya

| Soal | Pilihan di sini |
| --- | --- |
| Kode minimal, atau banyak lapisan dan file kecil | Minimal. Dipecah menurut tugas, bukan jumlah baris |
| Coverage 80%, atau satu test | Satu test yang gagal saat logika penting rusak. Aturan proyek menang kalau ada |
| Selalu bertanya dulu, atau langsung kerja | Langsung, dengan asumsi yang disebutkan. Bertanya hanya kalau jawabannya mengubah hasil |
| Desain berani, atau tenang | Tergantung layarnya: alat kerja tenang dan familiar, halaman promosi boleh berkarakter |
| Banyak format laporan dan tingkat masalah | Satu skala untuk semua: Critical, High, Medium, Low |

## Mengembangkan

Ubah file di `skills/devskill/`, lalu periksa:

```bash
claude plugin validate .
```

```bash
python3 skills/devskill/scripts/contrast.py --selftest
```

Folder `evals/` berisi tiga kasus uji. Perintah ini menjalankan Claude sungguhan, dengan dan tanpa skill, jadi memakai kuota:

```bash
claude plugin eval . --scaffold --allow-tools Write Edit Bash --runs 1
```

Saat menambah aturan: taruh di file bidangnya, jangan mengulang yang sudah ada, dan tulis alasannya. Kalau sebuah aturan tidak pernah mengubah hasil, hapus.

## Lisensi

MIT, lihat `LICENSE`. Sumber dan lisensi pihak ketiga ada di `skills/devskill/THIRD_PARTY_NOTICES.md`; bagian dari Impeccable memakai Apache 2.0.
