// DIBUAT OTOMATIS oleh scripts/guru_data.py dari spreadsheet Data Guru dan Karyawan SD Alfa Centauri TP 2026/2027.
// Jangan diedit tangan: ubah spreadsheet atau peta ROLE di skrip, lalu jalankan ulang.
// 61 orang, 61 dengan foto.
export type Person = { name: string; role: string; photo?: string };

export const manajemen: Person[] = [
  { name: "Eka Fransisca Yulianie, S.TP., M.Pd.", role: "Quality Assurance (QA)", photo: "/images/guru/eka-fransisca-yulianie.webp" },
  { name: "Eka Dewi Sulistiawati, S.Pd.I.", role: "Kepala Sekolah", photo: "/images/guru/eka-dewi-sulistiawati.webp" },
  { name: "Devi Febriyani, M.Psi., Psikolog", role: "Psikolog", photo: "/images/guru/devi-febriyani.webp" },
  { name: "Nita Puspitasari, S.Psi.", role: "Pengawas Kurikulum", photo: "/images/guru/nita-puspitasari.webp" },
  { name: "Amelina Janani, S.Pd.", role: "Wakil Kepala Sekolah Bidang Kurikulum", photo: "/images/guru/amelina-janani.webp" },
  { name: "Mia Rahmawati, S.Pd.", role: "Staf Wakasek Kurikulum", photo: "/images/guru/mia-rahmawati.webp" },
  { name: "Muhamad Arifin, M.Pd.", role: "Wakil Kepala Sekolah Bidang Kesiswaan", photo: "/images/guru/muhamad-arifin.webp" },
  { name: "Nabilah Azhar, S.Psi.", role: "Staf Wakasek Kesiswaan", photo: "/images/guru/nabilah-azhar.webp" },
  { name: "Widi Astuti, S.Sos.", role: "Wakil Kepala Sekolah Bidang Humas", photo: "/images/guru/widi-astuti.webp" },
  { name: "Risa Assyifa, S.Psi.", role: "Staf Wakasek Humas", photo: "/images/guru/risa-assyifa.webp" },
  { name: "Firman Sukma Ginanjar", role: "Sarana & Prasarana", photo: "/images/guru/firman-sukma-ginanjar.webp" },
];

export const guruKelas: Person[] = [
  { name: "Yuliana Herdiani, S.Psi.", role: "Guru Kelas 1A", photo: "/images/guru/yuliana-herdiani.webp" },
  { name: "Hira Sopiyani Rahayu, S.Pd.", role: "Guru Kelas 1B", photo: "/images/guru/hira-sopiyani-rahayu.webp" },
  { name: "Fauziah Utari, S.Pd.", role: "Guru Kelas 1C", photo: "/images/guru/fauziah-utari.webp" },
  { name: "Siti Sonia Asydah, S.I.Kom.", role: "Co-Teacher Kelas 1", photo: "/images/guru/siti-sonia-asydah.webp" },
  { name: "Riry Agustin Nadia, S.Psi.", role: "Guru Kelas 2A", photo: "/images/guru/riry-agustin-nadia.webp" },
  { name: "Imelda Bernika Widyastuti, S.Pd.", role: "Guru Kelas 2B", photo: "/images/guru/imelda-bernika-widyastuti.webp" },
  { name: "Elva Siti Fatimah, M.Pd.", role: "Guru Kelas 2C", photo: "/images/guru/elva-siti-fatimah.webp" },
  { name: "Eko Raya Rahman, S.Pd.", role: "Guru Kelas 3A", photo: "/images/guru/eko-raya-rahman.webp" },
  { name: "Zahra Elmaulida, S.Pd.", role: "Guru Kelas 3B", photo: "/images/guru/zahra-elmaulida.webp" },
  { name: "Kenanga Rahma Sadikin, S.Pd.", role: "Guru Kelas 3C", photo: "/images/guru/kenanga-rahma-sadikin.webp" },
  { name: "Kikit Rizqillah, S.Psi.", role: "Co-Teacher Kelas 3", photo: "/images/guru/kikit-rizqillah.webp" },
  { name: "Nabilah Azhar, S.Psi.", role: "Guru Kelas 4A", photo: "/images/guru/nabilah-azhar.webp" },
  { name: "Tria Wahyuni, S.Pd.", role: "Guru Kelas 4B", photo: "/images/guru/tria-wahyuni.webp" },
  { name: "Mia Rahmawati, S.Pd.", role: "Guru Kelas 5A", photo: "/images/guru/mia-rahmawati.webp" },
  { name: "Fitria Nur Hasannah, S.Sos.", role: "Guru Kelas 5B", photo: "/images/guru/fitria-nur-hasannah.webp" },
  { name: "Muhamad Arifin, M.Pd.", role: "Guru Kelas 6A", photo: "/images/guru/muhamad-arifin.webp" },
  { name: "Nida Aulia Rahmah, S.Pd.", role: "Guru Kelas 6B", photo: "/images/guru/nida-aulia-rahmah.webp" },
];

export const guruMapel: Person[] = [
  { name: "Azzahra Shabrina Salsabila, S.Pd.", role: "Guru PAI", photo: "/images/guru/azzahra-shabrina-salsabila.webp" },
  { name: "Syahrul Sani Awaludin, S.Pd.I.", role: "Guru PAI, Tahsin & Tahfidz", photo: "/images/guru/syahrul-sani-awaludin.webp" },
  { name: "Nita Puspitasari, S.Psi.", role: "Guru PPKn & IPAS (IPA)", photo: "/images/guru/nita-puspitasari.webp" },
  { name: "Tria Wahyuni, S.Pd.", role: "Guru PPKn & IPAS (IPA)", photo: "/images/guru/tria-wahyuni.webp" },
  { name: "Nida Aulia Rahmah, S.Pd.", role: "Guru Bahasa Indonesia", photo: "/images/guru/nida-aulia-rahmah.webp" },
  { name: "Eka Fransisca Yulianie, S.TP., M.Pd.", role: "Guru Matematika", photo: "/images/guru/eka-fransisca-yulianie.webp" },
  { name: "Nabilah Azhar, S.Psi.", role: "Guru Matematika", photo: "/images/guru/nabilah-azhar.webp" },
  { name: "Risa Assyifa, S.Psi.", role: "Guru Matematika", photo: "/images/guru/risa-assyifa.webp" },
  { name: "Amelina Janani, S.Pd.", role: "Guru Matematika", photo: "/images/guru/amelina-janani.webp" },
  { name: "Mia Rahmawati, S.Pd.", role: "Guru IPAS (IPS)", photo: "/images/guru/mia-rahmawati.webp" },
  { name: "Khodijah Musthofakillah J., S.Pd.", role: "Guru Bahasa Inggris", photo: "/images/guru/khodijah-musthofakillah-j.webp" },
  { name: "Riksandi Ihza Nugraha, S.Pd.", role: "Guru Bahasa Inggris", photo: "/images/guru/riksandi-ihza-nugraha.webp" },
  { name: "Agung Pujiana, S.Pd.", role: "Guru Seni & Budaya", photo: "/images/guru/agung-pujiana.webp" },
  { name: "Herdy Agrestiansyah, S.Pd.", role: "Guru PJOK", photo: "/images/guru/herdy-agrestiansyah.webp" },
  { name: "Syifa Nurul Fadhilah, S.Or.", role: "Guru PJOK", photo: "/images/guru/syifa-nurul-fadhilah.webp" },
  { name: "Mohamad Danil Rizaldi, S.Pd.", role: "Guru Bahasa Sunda", photo: "/images/guru/mohamad-danil-rizaldi.webp" },
  { name: "Widi Astuti, S.Sos.", role: "Guru Tahsin & Tahfidz", photo: "/images/guru/widi-astuti.webp" },
  { name: "Ammar", role: "Guru Tahsin & Tahfidz", photo: "/images/guru/ammar.webp" },
  { name: "Fitria Nur Hasannah, S.Sos.", role: "Guru Tahsin & Tahfidz", photo: "/images/guru/fitria-nur-hasannah.webp" },
  { name: "Alya Huriah Assegaff, S.Ag.", role: "Guru Tahsin & Tahfidz", photo: "/images/guru/alya-huriah-assegaff.webp" },
];

export const guruLssc: Person[] = [
  { name: "Mega Desianti, S.Pd.", role: "Guru LSU Kelas 1", photo: "/images/guru/mega-desianti.webp" },
  { name: "Farah Hilmi Azizah, S.Pd.", role: "Guru LSU Kelas 1", photo: "/images/guru/farah-hilmi-azizah.webp" },
  { name: "Asep Ridwan Nugraha, S.Psi.", role: "Guru LSU Kelas 1", photo: "/images/guru/asep-ridwan-nugraha.webp" },
  { name: "Alia Halima Sadiyah, S.Ag.", role: "Guru LSU Kelas 2", photo: "/images/guru/alia-halima-sadiyah.webp" },
  { name: "Iman Nurhadi, S.Pd.", role: "Guru LSU Kelas 2", photo: "/images/guru/iman-nurhadi.webp" },
  { name: "Ratna Wati, S.Ag.", role: "Guru LSU Kelas 2", photo: "/images/guru/ratna-wati.webp" },
  { name: "Rina Lestari, S.Psi.", role: "Guru LSU Kelas 2", photo: "/images/guru/rina-lestari.webp" },
  { name: "Faiz Ziaurrohman Aljihadi, S.E.", role: "Guru LSU Kelas 3", photo: "/images/guru/faiz-ziaurrohman-aljihadi.webp" },
  { name: "Selly Septiasti Luthfi, S.Psi.", role: "Guru LSU Kelas 3", photo: "/images/guru/selly-septiasti-luthfi.webp" },
  { name: "Siska Marcelina, S.Pd.", role: "Guru LSU Kelas 4", photo: "/images/guru/siska-marcelina.webp" },
  { name: "Muhammad Fiki Nugraha, S.Ag.", role: "Guru LSU Kelas 4", photo: "/images/guru/muhammad-fiki-nugraha.webp" },
  { name: "Safitri Nurmawati, S.Pd.", role: "Guru LSU Kelas 4", photo: "/images/guru/safitri-nurmawati.webp" },
  { name: "Rani Mandasari, S.Pd.", role: "Guru LSU Kelas 5", photo: "/images/guru/rani-mandasari.webp" },
  { name: "Zakiah Nur Ramadhan, S.Psi.", role: "Guru Drilling", photo: "/images/guru/zakiah-nur-ramadhan.webp" },
];

export const stafTu: Person[] = [
  { name: "Mamay Himayati, S.Pd.", role: "Staf Keuangan", photo: "/images/guru/mamay-himayati.webp" },
  { name: "Diksi Silfia Pazrin, S.E.", role: "Staf Tata Usaha", photo: "/images/guru/diksi-silfia-pazrin.webp" },
  { name: "Yani Suharyani, A.Md.", role: "Staf Tata Usaha", photo: "/images/guru/yani-suharyani.webp" },
];

export const stafIt: Person[] = [
  { name: "Bella Milati Kamila, S.S.I.", role: "Pustakawan", photo: "/images/guru/bella-milati-kamila.webp" },
  { name: "Hilma Nur Falia, S.S.", role: "Tim Media", photo: "/images/guru/hilma-nur-falia.webp" },
  { name: "Rizki Nur Alif", role: "Staf IT", photo: "/images/guru/rizki-nur-alif.webp" },
];

export const stafCaraka: Person[] = [
  { name: "Dudi Heryanto", role: "Caraka", photo: "/images/guru/dudi-heryanto.webp" },
  { name: "Yuli Yulianto", role: "Caraka", photo: "/images/guru/yuli-yulianto.webp" },
  { name: "Gilang Nugraha Yudha", role: "Caraka", photo: "/images/guru/gilang-nugraha-yudha.webp" },
];

export const stafSecurity: Person[] = [
  { name: "Cecep Saepul Rohman", role: "Security", photo: "/images/guru/cecep-saepul-rohman.webp" },
  { name: "Engkus Kusnadi", role: "Security", photo: "/images/guru/engkus-kusnadi.webp" },
  { name: "Inu Hasan Sugiwan", role: "Security", photo: "/images/guru/inu-hasan-sugiwan.webp" },
];

export const totalOrang = 61;
