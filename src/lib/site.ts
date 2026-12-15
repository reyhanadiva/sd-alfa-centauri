// Satu tempat untuk data yang sering berubah. Ganti nilai di sini, bukan di komponen.

export const site = {
  name: "SD Alfa Centauri",
  tagline: "To Be The Finest School In The World",
  phone: "022-7305453",
  phoneHref: "tel:+62227305453",
  email: "info@sdalfacentauri.sch.id",
  whatsapp: "6281223862294",
  whatsappDisplay: "0812-2386-2294",
  address: "Jl. Terate No. 10, Kota Bandung",
  instagram: "https://www.instagram.com/sdalfacentauri_official/",
  instagramHandle: "@sdalfacentauri_official",
  // Brosur SPMB TP 2027-2028 (6 halaman dari Canva, digabung jadi satu PDF). Belum ada versi bahasa Inggris,
  // jadi halaman EN menautkan brosur yang sama (labelnya menyebut "Indonesian").
  brosur: { id: "/brosur-spmb-sd-alfa-centauri-2027-2028.pdf", en: "/brosur-spmb-sd-alfa-centauri-2027-2028.pdf" },
};

// Foto stok Pexels (lisensi bebas pakai), dimuat langsung dari CDN. HANYA penampung sementara agar tampilan terbayang:
// ganti dengan foto asli sekolah. Kalau gagal dimuat, komponen Photo menampilkan placeholder berlabel.
export const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1280`;

export const waLink = (text = "Halo SD Alfa Centauri, saya ingin bertanya tentang SPMB.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text.replace(/\u00a0/g, " "))}`; // spasi tak-putus (nama sekolah) jadi spasi biasa di pesan

// Tahun ajaran SPMB yang sedang dibuka: mengikuti brosur yang dipasang (SPMB TP 2027-2028).
// Dipakai di pesan WhatsApp "Daftar SPMB" dan berita pengumuman. Ganti bersamaan dengan brosur tahun berikutnya.
export const spmb = {
  academicYear: "2027/2028",
  href: "#spmb",
};


const FOUNDED = 2009;
export const yearsActive = new Date().getFullYear() - FOUNDED;
export const thisYear = new Date().getFullYear();

export const links = { yayasan: "https://alfacentauri.sch.id/yayasan/" };

export const profileVideo: { mp4?: string; youtubeId?: string; poster: string } = {
  mp4: undefined,
  // "Alfa Centauri Schools Profile Video", kanal YouTube SD Alfa Centauri (diganti 15 Des 2026; sebelumnya FFhuIIKqQnQ, 2022).
  youtubeId: "79Gyb8wAoQQ",
  poster: "/images/gedung-sd-v2.webp", // spanduk "Tahun Ajaran 2022/2023" dihapus (putaran 58)
};

export const lokasi = {
  mapEmbed: "https://www.google.com/maps?q=SD+Alfa+Centauri+Jl.+Terate+No.+10+Bandung&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=SD+Alfa+Centauri+Jl.+Terate+No.+10+Bandung",
};

// Tanpa logo SSC. Isi `href` kalau sudah ada tautan internal yang dimaksud.
// Mitra bimbel. Situs resmi sesuai Tokopedia & direktori cabang (termasuk Bandung); dibuka di tab baru.
export const ssc = { name: "Sony Sugema College (SSC)", href: "https://sonysugemacollege.com/" as string | undefined };
