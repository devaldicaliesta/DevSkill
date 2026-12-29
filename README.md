# DevSkill

Satu skill untuk membangun, memeriksa, dan menguji software: kode, keamanan, UI, teks, plus alur kerja **keamanan ofensif** untuk target yang Anda miliki atau diizinkan menguji. Dibuat untuk Claude Code, dan folder skill-nya bisa dipakai di alat lain yang membaca `SKILL.md`.

Isinya digabung dan ditulis ulang dari tujuh proyek terbuka. Aturan yang saling bertentangan sudah diselesaikan menjadi satu standar, dan aturan yang sama tidak diulang di dua tempat.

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
- "hunt target ini" / "coba temukan IDOR di aplikasi saya" (hanya target terotorisasi — lihat di bawah)

Untuk memanggilnya langsung: `/devskill:devskill` (plugin) atau `/devskill` (folder yang disalin), diikuti permintaannya.

Review dan audit hanya menghasilkan laporan. Kode baru diubah kalau diminta.

## Penggunaan ofensif: hanya dengan izin

Suite ofensif (recon, kelas kerentanan, chaining, payload, report) hanya untuk target yang **Anda miliki atau diizinkan menguji**: program bug bounty dengan safe-harbor tertulis yang scope-nya sudah dibaca, pentest dengan surat penugasan, CTF, atau sistem Anda sendiri. Sebelum request apa pun, skill meminta kejelasan otorisasi (`SKILL.md` §2.8). Batas keras yang tetap berlaku: tidak menguji aset di luar scope, tidak denial-of-service, tidak menyedot data pengguna nyata melebihi yang dibutuhkan satu PoC, tidak rekayasa sosial orang sungguhan, tidak menanam persistence, tidak merusak data. Setiap kelas serangan dipasangkan dengan perbaikannya di referensi defensif.

## Isi

`SKILL.md` selalu dibaca; ia memegang semua aturan tetap dan satu skala tingkat masalah. File lain dibuka hanya saat pekerjaannya menyentuh bidang itu, supaya hemat konteks.

### Membangun dan memeriksa

| File di `skills/devskill/` | Isi |
| --- | --- |
| `SKILL.md` | Pengarah, aturan tetap, alur kerja, satu skala tingkat masalah, gerbang otorisasi |
| `references/code.md` | Perubahan terkecil yang tuntas, nama, immutability, error, async, komentar, test |
| `references/data-api.md` | API, query, skema, migrasi, job; aturan "hanya data nyata" untuk dashboard |
| `references/security.md` | Menulis kode aman: otorisasi, input→sink, upload file, tenancy, rahasia, uang, aksi ireversibel |
| `references/security-ai.md` | Keamanan fitur AI, agent, LLM, MCP (lethal trifecta, prompt injection, hardening) dan audit config `.claude/` sendiri |
| `references/security-platform.md` | Default Next.js, Express, Django, Rails, Flask, Spring, header, CI, dependency, cloud |
| `references/security-review.md` | Cara mengaudit kode sendiri dan menyaring temuan palsu |
| `references/ui-design.md` | Arah desain, tipografi, warna, craft floor, ciri tampilan generik, sterile default, onboarding, kritik |
| `references/ui-quality.md` | State, performa, responsif, animasi, kontras, keyboard, i18n, bukti |
| `references/writing.md` | Teks UI, README, commit, menyunting tulisan (Indonesia dan Inggris), portability test |
| `references/review.md` | Code review (kebenaran dan kualitas) |
| `scripts/contrast.py` | Menghitung kontras warna, cukup Python tanpa paket tambahan |

### Keamanan ofensif (target terotorisasi)

| File di `skills/devskill/` | Isi |
| --- | --- |
| `references/offensive.md` | Aturan keterlibatan, metodologi lima fase, recon, disiplin sesi |
| `references/offensive-web.md` | Kelas kerentanan web dan API: deteksi dan bukti dampak |
| `references/offensive-specialized.md` | GraphQL, CI/CD, cloud (pasca-akses), MCP, LLM/agent, mobile, smart contract/web3, paparan PII |
| `references/offensive-chaining.md` | Menaikkan temuan lemah jadi kritis, pola rantai, tangga eskalasi |
| `references/offensive-triage.md` | Gerbang 7 pertanyaan, daftar jangan-submit, CVSS, format laporan |
| `references/offensive-payloads.md` | Payload probe dan bypass (minimal, non-destruktif) |

## Diambil dari mana

| Sumber | Yang diambil | Yang sengaja ditinggal |
| --- | --- | --- |
| [ECC](https://github.com/affaan-m/ECC) | Validasi di action boundary, fail-closed, otorisasi untuk operasi persis, framing keamanan agentic dan CVE harness, OWASP 2025, konvensi kode dasar, upload file aman, audit config `.claude/` sendiri | Ratusan skill/hook/terjemahan lain, target coverage, batas baris per fungsi |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Metode audit, klasifikasi introduced/reopened/exposed, pemeriksaan kedua, isolasi tenancy dan salinan turunan, default framework | Mesin audit dengan puluhan sampai ratusan agent |
| [anti-slop](https://github.com/miqdadbadjuber/anti-slop) | Ciri UI generik, sterile default, mobile dan aksesibilitas, halusinasi kontras, kebersihan komentar, larangan data palsu, pola copywriting | Pertanyaan mode tiap sesi, alat kloning piksel |
| [Agentic-Bug-Hunter](https://github.com/awarexone/Agentic-Bug-Hunter) | **Seluruh alur ofensif terotorisasi**: metodologi, kelas kerentanan, GraphQL/CI-CD/cloud/MCP/LLM, chaining, gerbang triase, CVSS dan format laporan, payload probe, kelas smart contract/web3, paparan PII | Tooling serangan siap-tembak (skrip password spray, wordlist kredensial, otomasi massal), target di luar scope |
| [ponytail](https://github.com/DietrichGebert/ponytail) | Kode sesedikit mungkin tetapi tuntas, tanda komentar `shortcut:`/alasan dan ledger utangnya, urutan dan konsekuensi per temuan, level review | Papan tugas, webhook, alur PR otomatis |
| [no-ai-slop](https://github.com/petergyang/no-ai-slop) | Menyunting tanpa menghilangkan gaya penulis, pola teks hasil generasi, portability test, daftar kata penanda generator | |
| [Impeccable](https://github.com/pbakaus/impeccable) | Jenis layar (operate/persuade/read), standar minimum, craft floor konkret, state, animasi, strategi warna, file arah desain, kritik UI | Program terpisah yang harus diunduh, katalog arah desain |

Pola tulisan generik berbahasa Indonesia serta default Next.js, Rails, Flask, dan Firebase adalah tambahan, bukan dari sumber di atas.

## Aturan yang bertentangan dan pilihannya

| Soal | Pilihan di sini |
| --- | --- |
| Kode minimal, atau banyak lapisan dan file kecil | Minimal. Dipecah menurut tugas, bukan jumlah baris |
| Coverage 80%, atau satu test | Test yang gagal saat logika penting rusak. Aturan proyek menang kalau ada |
| Selalu bertanya dulu, atau langsung kerja | Langsung, dengan asumsi yang disebutkan. Bertanya hanya kalau jawabannya mengubah hasil |
| Desain berani, atau tenang | Tergantung layarnya: alat kerja tenang dan familiar, halaman promosi boleh berkarakter |
| Skala masalah | Satu skala untuk review (Critical/High/Medium/Low); laporan ofensif ke program pakai CVSS |
| Ofensif tanpa batas, atau bertanggung jawab | Hanya target terotorisasi, tanpa DoS/exfil nyata/out-of-scope; tiap serangan dipasangkan perbaikannya |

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

Saat menambah aturan: taruh di file bidangnya, jangan mengulang yang sudah ada (rujuk file lain), dan tulis alasannya. Kalau sebuah aturan tidak pernah mengubah hasil, hapus.

## Lisensi

MIT, lihat `LICENSE`. Sumber dan lisensi pihak ketiga ada di `skills/devskill/THIRD_PARTY_NOTICES.md`; bagian dari Impeccable memakai Apache 2.0.
