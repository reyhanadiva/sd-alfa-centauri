// Semua teks tampilan (Bahasa Indonesia) ada di sini. Versi Inggris: en.ts (bentuk datanya harus sama).
// Ini juga bentuk data yang kelak diisi dari panel admin. Isi non-teks (foto, ikon, tautan) ikut di sini
// supaya satu entri = satu objek utuh. TODO(data real) / TODO(foto) menandai isian yang masih contoh.
import { jaringan as _j } from "./shared";
import * as G from "./guru-data";
import { lokasi, px, site, spmb, waLink, ssc } from "@/lib/site";

const wa = (text: string) => waLink(`Halo SD Alfa Centauri, ${text}`);
const waLabel = "Lanjut ke admin (WhatsApp)";

const faqItems = [
  { q: "Apakah SD Alfa Centauri menerima anak berkebutuhan khusus?", a: "Ya. Sebagai sekolah penyelenggara pendidikan inklusif, kami memiliki **Learning Support & Stimulation Center (LSSC)**, unit layanan dengan **program sesuai kebutuhan dan kemampuan setiap murid**, di bawah **pengawasan psikolog**." }, // rumusan umum sesuai brosur SPMB 2027-2028 (putaran 60)
  { q: "Kurikulum apa yang digunakan?", a: "**Kurikulum Nasional** yang disesuaikan dengan kebutuhan siswa, supaya tiap anak bisa berkembang **sesuai bakat dan keunikannya**." },
  { q: "Bagaimana cara anak belajar di kelas?", a: "Pembelajaran **berpusat pada siswa** dan kolaboratif, memanfaatkan teknologi, serta dibarengi pembiasaan baik untuk menanamkan **7 karakter siswa**." },
  { q: "Apa saja ekstrakurikulernya?", a: "Ada **12 pilihan**: Pramuka, Tahsin, robotik, komik, dokter cilik, menari, renang, futsal, badminton, panahan, karate, dan pencak silat." },
  { q: "Kapan pendaftaran SPMB dibuka dan apa syaratnya?", a: "Jadwal dan syarat terbaru ada di **bagian SPMB**. Admin kami siap membantu lewat **WhatsApp**." },
  { q: "Berapa biaya pendidikan?", a: "Rincian biaya diinformasikan oleh admin **sesuai jenjang kelas dan program**. Silakan tanyakan lewat **WhatsApp**." },
  { q: "Apakah ada program tahfidz?", a: "Ada. Siswa mengikuti **program Tahfidz dengan munaqosyah**, serta shalat dhuha dan **shalat wajib berjamaah**." },
];
const pilar = ["Jujur", "Bersih & Rapi", "Mandiri", "Disiplin", "Tangguh", "Sopan & Santun", "Bermanfaat"];

export const id = {
  lang: "id" as "id" | "en",
  htmlLang: "id",
  ogLocale: "id_ID",
  path: "/",
  meta: {
    title: "SD Alfa Centauri Bandung | Sekolah Dasar Inklusif & Berkarakter",
    // Deskripsi meta (putaran 65, disetujui pengguna): <160 karakter, kata kunci "sekolah dasar inklusif ... Bandung" di depan,
    // nilai jual dari brosur SPMB 2027-2028 (psikolog, karakter, gratis bimbel SSC). Sengaja tanpa "SD Islam" (sekolah bukan SD Islam).
    description:
      "SD Alfa Centauri, sekolah dasar inklusif terakreditasi A di Bandung. Pendampingan diawasi psikolog, pembentukan karakter, gratis bimbel SSC. SPMB 2027/2028.",
    ogTitle: "SD Alfa Centauri Bandung",
    ogDescription: "To Be The Finest School In The World.",
  },

  nav: [
    { label: "Tentang", href: "#tentang", children: [
      { label: "Profil Sekolah", href: "#tentang", desc: "Sejarah dan visi" },
      { label: "Catatan Perjalanan", href: "#angka", desc: "Akreditasi A, kelas maks 20 murid, bimbel SSC" },
      { label: "Guru & Staf", href: "#guru", desc: "Manajemen, guru, dan staf" },
    ] },
    { label: "Program", href: "#program", children: [
      { label: "Pendampingan Inklusi", href: "#inklusi", desc: "Learning Support & Stimulation Center" },
      { label: "Matematika Gakko Tosho & Surala Math", href: "#program", desc: "Buku matematika Jepang dan e-learning" },
      { label: "Tahfidz", href: "#program", desc: "Program hafalan Al-Qur'an" },
      { label: "Ekstrakurikuler", href: "#ekskul", desc: "12 pilihan kegiatan" },
    ] },
    { label: "Info Orang Tua", href: "#fasilitas", children: [
      { label: "Fasilitas", href: "#fasilitas", desc: "Ruang belajar dan penunjang" },
      { label: "Prestasi", href: "#prestasi", desc: "Taqwa, Cerdas, Kreatif" },
      { label: "FAQ", href: "#faq", desc: "Pertanyaan umum" },
    ] },
    { label: "Berita", href: "#berita" },
    { label: "SPMB", href: "#spmb" },
  ] as { label: string; href: string; children?: { label: string; href: string; desc?: string }[] }[],
  ui: {
    mainMenu: "Menu utama", openMenu: "Buka menu", closeMenu: "Tutup menu", mobileMenu: "Menu seluler",
    portal: "Portal", register: "Daftar SPMB", registerShort: "Daftar", registerOnline: "Daftar SPMB Online",
    home: "SD Alfa Centauri, ke beranda", language: "Bahasa", skip: "Lewati ke konten utama",
  },
  portals: [
    { label: "Portal Orang Tua", href: "#" }, // TODO: isi URL portal sebenarnya
    { label: "Portal Guru", href: "#" },
  ],

  hero: {
    alt: "Tiga siswa SD Alfa Centauri berseragam dan berbatik tertawa bersama sambil membawa buku dan tas sekolah",
    sub: "Menumbuhkan anak yang **Taqwa**, **Cerdas**, dan **Kreatif**.",
    register: "Daftar SPMB",
    pauseMotion: "Jeda animasi latar", playMotion: "Putar animasi latar",
    accredited: "Terakreditasi A oleh BAN-S/M",
    accreditedShort: "Terakreditasi A",
  },
  cert: {
    open: "Lihat sertifikat", title: "Sertifikat Akreditasi A", aria: "Sertifikat akreditasi", close: "Tutup",
    alt: "Sertifikat akreditasi A dari BAN-S/M untuk SD Alfa Centauri", label: "Sertifikat akreditasi (BAN-S/M)",
    img: "/images/sertifikat-akreditasi.webp", info: "Terakreditasi A (Unggul), nilai 95. Berlaku sampai 31 Desember 2028.",
  },
  about: {
    lead: "SD Alfa Centauri berkomitmen mewujudkan visi",
    quote: "To Be The Finest School In The World",
    tail: "melalui misi membentuk generasi yang",
    link: "Taqwa, Cerdas, dan Kreatif",
    founded: "Berdiri 12 Juli 2009",
    under: "Di bawah naungan",
    foundation: "Yayasan Taqwa Cerdas Kreatif",
    twinTitle: "Bintang kembar Alfa Centauri",
    twinText: "Dua bintang melambangkan keseimbangan tujuan kami: mengantar ananda sukses di **dunia & akhirat**.",
  },
  video: {
    title: "Video profil SD Alfa Centauri", pause: "Jeda video", play: "Putar video",
    unmute: "Nyalakan suara", mute: "Matikan suara", soon: "Video profil menyusul", watch: "Tonton di YouTube",
  },

  // Pengganti "Mengapa memilih": hanya angka, sebagai "lencana misi". `n: null` = belum ada data (tampil "XX+").
  // Pasti (dari brosur SPMB 2027-2028): akreditasi A, maks 20 murid per kelas, gratis bimbel SSC.
  // Guru & tendik: jumlah orang unik di spreadsheet TP 2026/2027 (guru-data.ts). TODO(data real): siswa aktif, alumni.
  angka: {
    title: "Catatan perjalanan kami",
    aria: "Data sekolah",
    yearsLabel: "tahun berdiri",
    yearsNote: "Sejak 12 Juli 2009, Bumi sudah {n} kali mengelilingi Matahari bersama kami.",
    items: [
      { id: "akreditasi", value: "A", label: "Akreditasi BAN-S/M, nilai 95", cert: true, tone: "gold" },
      { id: "kelas", n: 20, label: "murid maksimal per kelas", tone: "coral" },
      { id: "ssc", value: "SSC", label: "Gratis bimbel bersama Sony Sugema College", tone: "mint", href: ssc.href, linkLabel: "Situs SSC" },
      { id: "siswa", n: null, label: "siswa aktif", tone: "blue" },
      { id: "guru", n: G.totalOrang, label: "guru dan tenaga kependidikan", tone: "lilac" },
      { id: "alumni", n: null, label: "alumni", tone: "peach" },
    ] as { id: string; label: string; n?: number | null; value?: string; cert?: boolean; tone: string; href?: string; linkLabel?: string }[],
  },

  program: {
    title: ["Program yang menumbuhkan ", "Taqwa, Cerdas, dan Kreatif"],
    tabsAria: "Ranah program",
    ranah: [
      { key: "Taqwa", photo: "/images/program-taqwa-tasmi-v2.webp" as string | undefined, photoPos: "66% 50%" as string | undefined, photoLabel: "Tasmi' Juz 30", tagline: "Iman yang tumbuh lewat kebiasaan.",
        items: [
          { icon: "quran", title: "Tahfidz & Munaqosyah", desc: "Menghafal Al-Qur'an, diuji lewat munaqosyah" },
          { icon: "sun", title: "Shalat Dhuha", desc: "Dibiasakan bersama di sekolah" },
          { icon: "masjid", title: "Shalat wajib berjamaah", desc: "Dilaksanakan berjamaah di sekolah" },
        ],
        // 7 karakter SD Alfa Centauri (brosur SPMB 2027-2028), dibiasakan setiap hari
        chips: { title: "7 karakter yang dibiasakan setiap hari", items: ["Jujur", "Bersih & rapi", "Mandiri", "Disiplin", "Tangguh", "Sopan & santun", "Bermanfaat"] } as { title: string; items: string[] } | undefined },
      { key: "Cerdas", photo: "/images/program-cerdas-expo.webp" as string | undefined, photoPos: "57% 50%" as string | undefined, photoLabel: "Siswa memamerkan proyek di Expo", tagline: "Bernalar, berhitung, dan berkarya dengan teknologi.",
        items: [
          // Gakko Tosho = penerbit buku matematika Jepang (seri "Belajar Bersama Temanmu Matematika" di Kurikulum Merdeka);
          // Surala Math = e-learning matematika (istilah di brosur SPMB 2027-2028).
          { icon: "calc", title: "Matematika Gakko Tosho & Surala Math", desc: "Buku matematika dari Jepang, diperkuat latihan e-learning Surala Math" },
          // Brosur: "Gratis bimbel SSC". Tanpa logo SSC.
          { icon: "ssc", title: "Gratis bimbel SSC", desc: "Jam belajar tambahan bersama", link: { text: ssc.name, href: ssc.href } },
          { icon: "project", title: "Project Based Learning", desc: "Belajar lewat proyek nyata" },
          { icon: "trophy", title: "Pembinaan FLS2N & Olimpiade", desc: "Bimbingan menuju lomba dan olimpiade" },
        ],
        chips: undefined },
      { key: "Kreatif", photo: "/images/program-kreatif-pentas.webp" as string | undefined, photoPos: "50% 30%" as string | undefined, photoLabel: "Penampilan tari siswa", /* Drive HUMAS Kreatif.jpg (putaran 66), dipotong ke kelompok kanan: layar di tengah menampilkan sosok bertopeng berikat kepala hijau */ tagline: "Ruang untuk berkarya dan tampil.",
        items: [
          { icon: "reflect", title: "Pekan Refleksi", desc: "Waktu merefleksikan perjalanan belajar" },
          { icon: "parents", title: "Parents Day", desc: "Hari kebersamaan sekolah dan orang tua" },
          { icon: "expo", title: "Expo", desc: "Memamerkan hasil belajar siswa" },
          { icon: "trip", title: "Fieldtrip Edukatif", desc: "Belajar langsung di luar kelas" },
        ],
        chips: undefined },
    ],
    // 12 ekskul (Des 2026). Dokter Cilik jadi ekskul ke-12 (konfirmasi pengguna, putaran 62). Dua tampilan: kisi ikon atau foto besar yang bisa digeser.
    // Ikon `art`: mainan 3D dari ChatGPT (Tahap 3, public/ekskul/*.webp, dipotong scripts/slice_grid.py).
    // Foto 6 ekskul baru masih foto stok Pexels SEMENTARA (TODO: ganti foto asli kegiatan sekolah).
    ekskul: {
      title: "Ekstrakurikuler", short: "Ekskul", sub: "kegiatan sesuai minat ananda.", countChip: "{n} pilihan", countLabel: "pilihan kegiatan",
      view: "Tampilan", viewLabel: "Tampilan {x}", grid: "Kisi", photo: "Foto", see: "Lihat foto {x}", prev: "Sebelumnya", next: "Berikutnya", seeAll: "Lihat semua foto", seeAllSub: "Suasana tiap kegiatan, satu per satu",
      items: [
        { icon: "tent", art: "/ekskul/pramuka.webp", label: "Pramuka", photo: "/images/ekskul-pramuka-latihan-hd.webp" },
        { icon: "tahsin", art: "/ekskul/tahsin.webp", label: "Tahsin", photo: px(8164742) },
        { icon: "bot", art: "/ekskul/robotik.webp", label: "Robotik", photo: px(7868892) },
        { icon: "komik", art: "/ekskul/komik.webp", label: "Komik", photo: px(33568904) },
        { icon: "dokter", art: "/ekskul/dokter-cilik-v2.webp", label: "Dokter Cilik", photo: "/images/ekskul-dokter-cilik.webp" }, // Drive HUMAS (Ekskul/Dokter Cilik.jpg); ekskul ke-12, dikonfirmasi pengguna (putaran 62)
        { icon: "dance", art: "/ekskul/menari.webp", label: "Menari", photo: "/images/ekskul-tari.webp" },
        { icon: "swim", art: "/ekskul/renang.webp", label: "Renang", photo: "/images/ekskul-renang.webp" },
        { icon: "goal", art: "/ekskul/futsal.webp", label: "Futsal", photo: px(8813564) },
        { icon: "shuttle", art: "/ekskul/badminton.webp", label: "Badminton" }, // foto dilepas dulu: menunggu foto resmi dari Drive HUMAS
        { icon: "target", art: "/ekskul/panahan.webp", label: "Panahan", photo: "/images/ekskul-panahan.webp" },
        { icon: "fist", art: "/ekskul/karate.webp", label: "Karate", photo: "/images/ekskul-karate.webp" },
        { icon: "silat", art: "/ekskul/silat.webp", label: "Pencak Silat", photo: "/images/ekskul-silat.webp" },
      ] as { icon: string; art: string; label: string; photo?: string }[],
    },
  },

  fasilitas: {
    title: ["Ruang belajar ", "sehari-hari"],
    perKelasLabel: "Di setiap kelas",
    perKelas: ["TV interaktif/\u200bproyektor", "AC", "CCTV", "Internet 24 jam"], // brosur SPMB 2027-2028: "TV interactive/Proyektor" per ruangan (putaran 63)
    perKelasIcon: ["proyektor", "ac", "cctv", "internet"], // ikon mainan 3D (ToyIcon), urutan sama dengan perKelas
    listAria: "Daftar fasilitas",
    // Sumber: website lama + folder Drive HUMAS "Website SD Alfa Centauri 2026/Fasilitas" (foto asli, Des 2026).
    // TODO(foto): Ruang multimedia, Mushola, Portal Orang Tua belum ada foto asli.
    // Urutan (Des 2026): dibuka dengan ruang yang paling "bercerita" (perpustakaan, TV interaktif, ruang multimedia),
    // perlengkapan kelas sesudahnya. Urutan item di en.ts harus sama.
    items: [
      { title: "Perpustakaan", photo: "/images/fasilitas-perpustakaan.webp" },
      { title: "TV interaktif", photo: "/images/fasilitas-tv-interaktif-v2.webp" }, // Drive HUMAS: hasil rapikan Gemini
      { title: "Ruang multimedia", photo: "/images/kelas-komputer.webp" },
      { title: "Internet 24 jam", photo: "/images/fasilitas-internet-v2.webp", pos: "50% 30%" }, // Drive HUMAS: hasil rapikan Gemini; pos menjaga ujung antena tidak terpotong di bingkai lebar
      { title: "Proyektor", photo: "/images/fasilitas-proyektor-v3.webp" }, // Drive HUMAS: Gemini versi perbaikan (tanpa sorot cahaya buatan), 17 Des 2026
      { title: "AC", photo: "/images/fasilitas-ac-v2.webp" }, // Drive HUMAS: hasil rapikan Gemini
      { title: "CCTV", photo: "/images/fasilitas-cctv-v2.webp" }, // Drive HUMAS: hasil rapikan Gemini
      { title: "Mushola", photo: px(29832037) },
      { title: "Portal Orang Tua", caption: "Memantau perkembangan akademik dan karakter ananda.", photo: "/images/fasilitas-portal-orang-tua-v2.webp" }, // Drive HUMAS: tangkapan layar portal, dipotong ke bagian atas kartu supaya tulisannya terbaca di bingkai lebar (putaran 66)
    ] as { title: string; caption?: string; photo?: string; pos?: string }[],
  },

  inklusi: {
    badge: "Learning Support & Stimulation Center (LSSC)",
    title: ["Program Pendidikan ", "Inklusif"],
    sub: "Setiap anak belajar dengan caranya.",
    points: [
      { icon: "psikolog", title: "Pengawasan Psikolog Profesional", desc: "Program dirancang dan dipantau tenaga ahli." },
      { icon: "ppi", title: "Program Sesuai Kebutuhan Anak", desc: "Disesuaikan dengan kemampuan tiap murid." }, // rumusan umum (brosur), putaran 60
      { icon: "terapi", title: "Menunjang Perkembangan Anak", desc: "Agar setiap anak tumbuh sesuai potensinya." }, // rumusan umum (brosur), putaran 60
    ],
    activitiesLabel: "Kegiatan pendampingan",
    // TODO(konfirmasi): kalimat ini rumusan saya dari daftar kegiatan.
    activitiesSub: "Latihan motorik, keseimbangan, dan konsentrasi lewat kegiatan sehari-hari. Arahkan kursor ke bintang untuk menyalakannya.",
    activitiesSubTouch: "Latihan motorik, keseimbangan, dan konsentrasi lewat kegiatan sehari-hari.",
    activities: [
      { icon: "manik", label: "Menyusun Manik-manik" },
      { icon: "yoga", label: "Yoga" },
      { icon: "puzzle", label: "Puzzle" },
      { icon: "seimbang", label: "Latihan Keseimbangan" },
      { icon: "gambar", label: "Menggambar" },
      { icon: "kancing", label: "Mengancing" },
    ],
  },

  // Dikelompokkan per ranah. SEMUA isian masih contoh (TODO(data real)): nama lomba, juara, tingkat, tahun, jumlah.
  prestasi: {
    title: "Prestasi siswa",
    groupsAria: "Prestasi per ranah: Taqwa, Cerdas, Kreatif",
    sub: "Dikelompokkan menurut tiga ranah sekolah.",
    totalTitle: "Total prestasi",
    totalLabel: "prestasi sejak {y}, di tingkat kota hingga nasional", total: null as number | null, since: 2009,
    countLabel: "prestasi",
    aria: "Prestasi per ranah",
    groups: [
      { key: "Taqwa", tone: "taqwa", scope: "Lomba keagamaan", count: null as number | null,
        items: [["Juara 1", "[Lomba tahfidz], tingkat kota, 20XX"], ["Juara 2", "[MTQ/MHQ], tingkat provinsi, 20XX"], ["Juara 3", "[Lomba adzan/kaligrafi], tingkat kota, 20XX"]] },
      { key: "Cerdas", tone: "cerdas", scope: "Akademik dan OSN", count: null as number | null,
        items: [["Juara 1", "[Olimpiade matematika], tingkat kota, 20XX"], ["Medali perak", "[OSN IPA], tingkat provinsi, 20XX"], ["Finalis", "[Lomba sains], tingkat nasional, 20XX"]] },
      { key: "Kreatif", tone: "kreatif", scope: "Seni dan olahraga, FLS2N, O2SN", count: null as number | null,
        items: [["Juara 1", "[FLS2N: tari], tingkat kota, 20XX"], ["Juara 2", "[O2SN: renang], tingkat provinsi, 20XX"], ["Juara 3", "[Lomba seni rupa], tingkat kota, 20XX"]] },
    ] as { key: string; tone: "taqwa" | "cerdas" | "kreatif"; scope: string; count: number | null; items: string[][] }[],
  },

  // Guru & staf: data asli dari spreadsheet "Data Guru dan Karyawan SD Alfa Centauri TP 2026/2027" lewat
  // scripts/guru_data.py -> guru-data.ts (jangan edit nama/jabatan di sini). Satu orang bisa muncul di beberapa
  // kelompok (mis. wakasek yang juga guru kelas). Foto: potret berlatar transparan di public/images/guru/
  // (scripts/guru_portrait.py dari foto layar hijau OneDrive). Tanpa `photo` = tampil "Foto menyusul".
  guru: {
    title: "Guru dan staf",
    sub: "Orang-orang yang menemani ananda belajar dan tumbuh setiap hari.",
    tabsAria: "Kelompok guru dan staf",
    photoSoon: "Foto menyusul",
    viewAria: "Pilih tampilan", viewSlide: "Tampilan geser", viewGrid: "Tampilan grid",
    groupsAria: "Pilih kelompok",
    slideHint: "Geser kartu atau arahkan kursor untuk berhenti",
    searchLabel: "Cari guru atau staf", searchPlaceholder: "Cari nama, kelas (4A)…", searchClear: "Hapus pencarian",
    searchCount: "{n} orang ditemukan", searchEmpty: "Tidak ada yang cocok dengan “{q}”.",
    searchHint: "Coba nama depan saja, kelas (mis. 3B), atau mata pelajaran.",
    tabs: [
      { key: "manajemen", label: "Manajemen", groups: [{ label: "", people: G.manajemen }] },
      { key: "guru", label: "Guru", groups: [
        { label: "Guru Kelas", people: G.guruKelas },
        { label: "Guru Mapel", people: G.guruMapel },
        { label: "Guru LSSC", people: G.guruLssc },
      ] },
      { key: "staf", label: "Staf", groups: [
        { label: "Tata Usaha & Keuangan", people: G.stafTu },
        { label: "Perpustakaan, Media & IT", people: G.stafIt },
        { label: "Caraka", people: G.stafCaraka },
        { label: "Security", people: G.stafSecurity },
      ] },
    ] as { key: string; label: string; groups: { label: string; people: G.Person[] }[] }[],
  },

  galeri: {
    title: ["Galeri ", "kegiatan"], aria: "Galeri kegiatan", zoom: "Perbesar: {x}", close: "Tutup", prev: "Sebelumnya", next: "Berikutnya",
    items: [
      { title: "Membaca Bersama", caption: "Menumbuhkan kebiasaan membaca sejak dini.", photo: "/images/galeri-membaca-bersama.webp", pos: "38% 60%", more: ["/images/siswa-membaca.webp"] }, // Drive HUMAS Galeri/Membaca Bersama.jpeg (putaran 67): siswa membaca di perpustakaan; foto lama tetap di album
      { title: "River Clean Up", caption: "Belajar peduli lingkungan lewat aksi nyata.", photo: "/images/galeri-river-clean-up.webp", pos: "50% 78%" },
      { title: "Parents Day", caption: "Hari kebersamaan sekolah dan orang tua.", photo: "/images/galeri-parents-day.webp" },
      { title: "Munaqosyah", caption: "Ujian hafalan Al-Qur'an siswa.", photo: "/images/galeri-munaqosyah-wisuda.webp" },
      { title: "Fieldtrip", caption: "Belajar langsung di luar kelas.", photo: "/images/galeri-fieldtrip.webp" },
      { title: "Pekan Refleksi", caption: "Karya dan ide ananda tampil.", photo: "/images/galeri-pekan-refleksi.webp", pos: "56% 50%", more: ["/images/pentas-siswa.webp", "/images/tari-fls2n.webp"] },
      { title: "Expo", caption: "Pameran hasil belajar siswa.", photo: "/images/galeri-expo-2026.webp" },
      // Foto Drive HUMAS (Olimpiade.HEIC → JPG). `pos` menurunkan potongan di kartu melebar (5:4) supaya
      // papan nama sekolah tuan rumah di dinding tidak ikut dan kaki siswa tetap utuh.
      { title: "Olimpiade", caption: "Menguji kemampuan lewat kompetisi.", photo: "/images/galeri-olimpiade.webp", pos: "50% 88%" },
      { title: "Pembiasaan Karakter", caption: "Mandiri dan bersih lewat kebiasaan sehari-hari.", photo: "/images/pembiasaan-bersih.webp" },
    ] as { title: string; caption: string; photo?: string; more?: string[]; pos?: string }[], // `more` = foto lain dari kegiatan yang sama (muncul saat kartu diklik); `pos` = titik fokus potongan foto
  },

  // Testimoni asli dari orang tua (dikirim Mas Reyhan, 29 Okt 2026). Pastikan sudah ada izin tertulis untuk dimuat.
  // `photo`: foto orang tua (mis. "/images/testimoni/bu-sari.webp", persegi 800x800), kosong = inisial.
  testimoni: {
    title: "Cerita mereka, tentang sekolah.", readMore: "Baca selengkapnya", close: "Tutup", prev: "Testimoni sebelumnya", next: "Testimoni berikutnya", pick: "Pilih testimoni", item: "Testimoni {n}: {p}", photoAlt: "Foto {x}", photoLabel: "orang tua", stars: "Lima bintang", pause: "Jeda pergantian otomatis", play: "Putar pergantian otomatis",
    items: [
      { quote: "Kami dengan yakin memilih SD Alfa Centauri sebagai langkah awal putri kami untuk bertumbuh. SD Alfa Centauri memiliki banyak poin yang kami harapkan, di antaranya pembentukan & penanaman karakter, pendidikan agama yang menyeluruh, tenaga pengajar yang berkualitas, komunikasi antara guru & orang tua yang intens, penerapan adab dan kebiasaan baik yang diterapkan juga di rumah, dan selalu mendapatkan motivasi yang terarah. SD Alfa Centauri membuat kami merasakan telah menemukan partner yang tepat untuk pendidikan putri kami.", name: "Arzhusinta Kumala Dewi", highlight: "Menemukan **partner yang tepat** untuk pendidikan putri kami.", persona: "Ibu Rumah Tangga", note: "Orang tua siswa kelas 1", photo: "/images/testimoni/arzhusinta.webp" },
      { quote: "Setelah meriset beberapa sekolah, saya jatuh cinta pada misi SD Alfa Centauri: “Menciptakan suasana lingkungan sekolah yang aman dan ramah untuk seluruh siswa dengan karakteristiknya masing-masing.” Tenaga ahli sekolah, dalam hal ini psikolog, dan para gurunya ternyata orang-orang yang saya kenal dan saya tahu persis etos kerjanya. Karena itu, saya makin yakin untuk berkolaborasi dengan SD Alfa Centauri dalam mendidik anak saya.", name: "Dr. M. Zein Permana, S.Psi., M.Si.", highlight: "Jatuh cinta pada **misi SD Alfa Centauri.**", persona: "Akademisi Psikologi, dosen UNJANI, Founder & BOC sintesawellness.com", note: "Orang tua siswa kelas 3", photo: "/images/testimoni/zein-permana.webp" },
      { quote: "Menyekolahkan di Alfa Centauri merupakan keputusan yang tepat. Pengembangan karakter berbasis nilai keagamaan yang diterapkan di sekolah, serta atmosfer kekeluargaan, memberikan kenyamanan untuk tumbuh dan berkembang, baik secara akademis maupun kepribadian. Kami juga sangat menghargai pendekatan para guru dan staf yang suportif dalam mendidik serta mendampingi keseharian. Lingkungan inilah yang menjadikan sekolah sebagai rumah kedua bagi putri kami.", name: "dr. Fathy Fathini, SpJP, FIHA", highlight: "Sekolah sebagai **rumah kedua** bagi putri kami.", persona: "Dokter Spesialis Jantung", note: "Orang tua siswa kelas 2", photo: "/images/testimoni/fathy-fathini.webp" },
      // TODO(konfirmasi): kalimat terakhir pada pesan asli terpotong ("beberapa potensi yang tidak ..."); di sini dipotong sampai kalimat yang utuh.
      { quote: "Kedua anak kami merupakan siswa pindahan. Penerimaan yang baik dari guru, teman, dan warga sekolah lainnya membuat anak kami berangkat ke sekolah setiap hari dengan penuh semangat. Selain menunjukkan motivasi belajar dan capaian akademik yang baik, mereka juga cenderung membawa kedamaian dan mau membantu teman yang kesulitan belajar.", name: "Muhamad Luthfi Imam Nurhakim, ST., M.T.", highlight: "Berangkat ke sekolah **dengan penuh semangat.**", persona: "Dosen FTMD ITB", note: "Orang tua siswa kelas 2, 5 & 6", photo: "/images/testimoni/luthfi-imam.webp" },
    ] as { quote: string; highlight: string; name: string; persona: string; note: string; photo?: string }[],
  },

  // Foto berita dari folder Drive HUMAS "Website SD Alfa Centauri 2026/Berita" (Des 2026). Judul dari website lama; ringkasan dan tanggal masih tulisan ulang, tautan masih "#".
  berita: {
    title: ["Kabar ", "sekolah"], sub: "Kabar kegiatan, prestasi, dan pengumuman dari sekolah.", all: "Semua berita", featured: "Sorotan", aria: "Berita terbaru", photoLabel: "Foto berita",
    items: [
      { cat: "Karakter", date: "Sep 2026", title: "Duta Karakter Bersih dan Rapi: Ternyata, Hal Sederhana Ini Diperhatikan Sekolah", excerpt: "Menjaga kebersihan dan kerapian mungkin terlihat seperti hal sederhana dalam keseharian, tetapi dibiasakan dan diapresiasi sekolah.", href: "#", photo: "/images/berita-duta-bersih-rapi.webp" },
      { cat: "Karakter", date: "Sep 2026", title: "Duta Karakter Disiplin: Tumbuh dari Kebiasaan Kecil", excerpt: "Apresiasi untuk siswa yang menunjukkan pembiasaan karakter disiplin dalam keseharian di sekolah.", href: "#", photo: "/images/berita-duta-disiplin.webp" },
      { cat: "Kegiatan", date: "Sep 2026", title: "Studi Tiru SD Alfa Centauri ke SD Muhammadiyah Sapen", excerpt: "Bagian dari upaya terus mengembangkan kualitas program pendidikan.", href: "#", photo: "/images/berita-studi-tiru-sapen.webp" },
      { cat: "Pengumuman", date: "Okt 2026", title: `SPMB ${spmb.academicYear} Resmi Dibuka, Daftarkan Ananda Kini`, excerpt: "Jadwal, syarat, dan cara mendaftar kini bisa ditanyakan langsung ke admin.", href: "#", photo: "/images/berita-spmb-poster.webp" },
    ],
  },

  faq: {
    title: ["Pertanyaan ", "umum"],
    photoAlt: "Siswa SD Alfa Centauri membaca bersama", photoLabel: "Suasana kelas",
    noAnswer: "Membutuhkan informasi lebih lanjut?", help: "Tim admin kami siap membantu menjawab pertanyaan Anda melalui WhatsApp.", ask: "Hubungi admin via WhatsApp",
    askWa: wa("saya ingin bertanya tentang: "),
    items: faqItems,
  },

  lokasi: {
    label: "Lokasi", street: "Jl. Terate No. 10,", city: "Kota Bandung",
    phoneLabel: "Telepon sekolah", phoneCta: "Telepon", waLabel: "WhatsApp admin", waCta: "Chat",
    waText: wa("saya ingin bertanya tentang SPMB."), directions: "Petunjuk arah", mapTitle: "Peta lokasi SD Alfa Centauri",
  },

  closing: {
    title: ["Siap bertumbuh bersama ", "Alfa Centauri?"],
    text: "Tanyakan jadwal, syarat, dan cara mendaftar. Admin kami siap membantu lewat WhatsApp.",
    register: "Daftar SPMB", registerWa: wa(`saya ingin mendaftar SPMB ${spmb.academicYear}.`),
    ask: "Tanya admin", askWa: wa("saya ingin bertanya."),
    brosur: "Unduh brosur SPMB 2027-2028 (PDF)",
    about: "Sekolah dasar inklusif di Bandung, terakreditasi A.",
    explore: "Jelajahi", visit: "Kunjungi kami", network: "Jaringan pendidikan",
    explorer: [["Tentang", "#tentang"], ["Program", "#program"], ["Fasilitas", "#fasilitas"], ["Guru & Staf", "#guru"], ["Prestasi", "#prestasi"], ["Berita", "#berita"], ["FAQ", "#faq"], ["Lokasi", "#lokasi"]] as string[][],
    wa: "(WhatsApp)", rights: "Seluruh hak cipta dilindungi.",
    jaringan: _j("Language Course for Da'wah dan Ummah"),
  },

  assistant: {
    name: "Asisten SD Alfa Centauri",
    tagline: "Kami bantu jawab pertanyaan Anda",
    bubbles: ["Bingung soal pendaftaran?", `Ada pertanyaan soal SPMB ${spmb.academicYear}?`, "Ingin tahu biaya dan program?", "Mau jadwalkan kunjungan ke sekolah?", "Kesulitan menemukan informasi?"],
    bubbleClose: "Tutup sapaan",
    fab: "Buka asisten, kami bisa bantu menjawab",
    fabClose: "Tutup asisten",
    close: "Tutup", dialog: "Asisten SD Alfa Centauri",
    greeting: "Halo! Kami siap membantu. Pilih topik di bawah atau tulis pertanyaan Anda.",
    placeholder: "Tulis pertanyaan…", question: "Pertanyaan", send: "Kirim", typing: "Mengetik",
    fallback: "Maaf, kami belum punya jawaban untuk itu. Pilih topik di bawah, atau tanyakan langsung ke admin kami.",
    waLabel,
    waAsk: (q: string) => wa(`saya ingin bertanya: ${q}`),
    // Cara kerja: tiap entri punya kata kunci. Pertanyaan dibersihkan lalu diberi skor per entri (jumlah kata kunci
    // yang muncul, kata panjang bernilai lebih). Skor tertinggi menjawab; 0 = alihkan ke admin. Bukan AI, tanpa server.
    kb: [
      { chip: "Cara daftar SPMB", keys: ["daftar", "spmb", "syarat", "pendaftaran", "masuk sd", "penerimaan"], text: faqItems[4].a, links: [{ label: waLabel, href: wa("saya ingin bertanya: cara dan jadwal pendaftaran SPMB") }] },
      { chip: "Biaya pendidikan", keys: ["biaya", "spp", "uang", "bayar", "harga", "tarif", "gratis"], text: faqItems[5].a, links: [{ label: waLabel, href: wa("saya ingin bertanya: biaya pendidikan") }] },
      { chip: "Anak berkebutuhan khusus", keys: ["khusus", "abk", "inklusi", "inklusif", "lsu", "lssc", "stimulasi", "psikolog", "terapi", "autis", "adhd", "disleksia"], text: faqItems[0].a },
      { chip: "Ekstrakurikuler", keys: ["ekskul", "ekstra", "futsal", "renang", "pramuka", "robotik", "menari", "badminton", "bulu tangkis", "karate", "silat", "pencak", "panahan", "memanah", "tahsin", "komik"], text: faqItems[3].a },
      { chip: "Tahun berdiri", keys: ["berdiri", "didirikan", "sejarah", "tahun berapa", "sejak kapan", "dibuka tahun", "usia sekolah", "umur sekolah"], text: "SD Alfa Centauri berdiri pada 12 Juli 2009." },
      { keys: ["akreditasi", "terakreditasi", "sertifikat", "ban "], text: "SD Alfa Centauri terakreditasi A oleh BAN-S/M." },
      { keys: ["motto", "visi", "slogan", "tagline", "finest"], text: `Motto kami: "${site.tagline}".` },
      { keys: ["karakter", "pilar", "akhlak", "adab"], text: `Kami menanamkan 7 karakter siswa: ${pilar.join(", ")}.` },
      { keys: ["kurikulum", "mapel", "mata pelajaran"], text: faqItems[1].a },
      { keys: ["cara belajar", "metode", "pembelajaran", "belajar di kelas", "student centered"], text: faqItems[2].a },
      { keys: ["tahfidz", "quran", "qur'an", "hafal", "hafalan", "munaqosyah", "dhuha", "shalat", "sholat"], text: faqItems[6].a },
      { keys: ["gakko", "tosho", "surala", "matematika", "berhitung", "numerasi"], text: "Matematika diajarkan dengan buku Gakko Tosho dari Jepang dan diperkuat latihan e-learning Surala." },
      { keys: ["guru", "pengajar", "staf", "kepala sekolah", "wali kelas"], text: "Profil manajemen, guru (guru kelas, guru mapel, guru LSSC), dan staf ada di bagian Guru dan staf halaman ini." },
      { keys: ["bimbel", "ssc", "sony", "les ", "kelas 5", "kelas lima"], text: "Tersedia bimbel kelas 5 bersama Sony Sugema College (SSC)." },
      { keys: ["portal", "rapor", "raport", "nilai anak", "perkembangan anak"], text: "Portal Orang Tua memungkinkan orang tua memantau perkembangan akademik dan karakter ananda." },
      { chip: "Fasilitas", keys: ["fasilitas", "cctv", "proyektor", "internet", "wifi", "mushola", "musholla", "multimedia", "ruang kelas", "tv interaktif"], text: "Di setiap kelas ada TV interaktif atau proyektor, AC, CCTV, dan internet 24 jam. Tersedia juga perpustakaan, ruang multimedia, mushola, dan Portal Orang Tua." },
      { chip: "Lokasi sekolah", keys: ["lokasi", "alamat", "dimana", "di mana", "maps", "peta", "arah", "letak"], text: `${site.name} berada di ${site.address}.`, links: [{ label: "Buka di Google Maps", href: lokasi.mapLink }] },
      { keys: ["telepon", "telpon", "kontak", "hubungi", "nomor", "email", "whatsapp", "nomer"], text: `Telepon sekolah ${site.phone}, WhatsApp ${site.whatsappDisplay}, email ${site.email}.`, links: [{ label: "Chat WhatsApp", href: waLink() }, { label: "Telepon", href: site.phoneHref }] },
      { keys: ["instagram", "sosmed", "media sosial", "sosial media"], text: `Ikuti kami di Instagram ${site.instagramHandle}.`, links: [{ label: "Buka Instagram", href: site.instagram }] },
      { keys: ["smp", "sma", "tk ", "taman kanak", "lanjut", "jenjang", "yayasan", "english now", "lcdu"], text: "Alfa Centauri juga memiliki TK, SMP, dan SMA. Daftar lengkapnya ada di bagian bawah halaman ini.", links: _j("").slice(1, 4).map((j) => ({ label: j.label, href: j.href })) },
      { chip: "Brosur", keys: ["brosur", "brochure", "unduh", "download", "profil sekolah"], text: "Brosur SPMB TP 2027-2028 berisi rincian biaya, jadwal pendaftaran & psikotes, serta persyaratan.", links: [{ label: "Unduh brosur (PDF)", href: site.brosur.id }] },
    ] as { chip?: string; keys: string[]; text: string; links?: { label: string; href: string }[] }[],
  },
};

export type Content = typeof id;
