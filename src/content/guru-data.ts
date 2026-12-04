// DIBUAT OTOMATIS oleh scripts/guru_data.py dari spreadsheet Data Guru dan Karyawan SD Alfa Centauri TP 2026/2027.
// Jangan diedit tangan: ubah spreadsheet atau peta ROLE di skrip, lalu jalankan ulang.
// 61 orang, 11 dengan foto.
export type Person = { name: string; role: string; photo?: string };

export const manajemen: Person[] = [
  { name: "Eka Fransisca Yulianie, S.TP., M.Pd.", role: "Quality Assurance (QA)", photo: "/images/guru/eka-fransisca-yulianie.webp" },
  { name: "Eka Dewi Sulistiawati, S.Pd.I.", role: "Kepala Sekolah" },
  { name: "Devi Febriyani, M.Psi., Psikolog", role: "Psikolog", photo: "/images/guru/devi-febriyani.webp" },
  { name: "Nita Puspitasari, S.Psi.", role: "Pengawas Kurikulum", photo: "/images/guru/nita-puspitasari.webp" },
  { name: "Amelina Janani, S.Pd.", role: "Wakil Kepala Sekolah Bidang Kurikulum" },
  { name: "Mia Rahmawati, S.Pd.", role: "Staf Wakasek Kurikulum" },
  { name: "Muhamad Arifin, M.Pd.", role: "Wakil Kepala Sekolah Bidang Kesiswaan" },
  { name: "Nabilah Azhar, S.Psi.", role: "Staf Wakasek Kesiswaan" },
  { name: "Widi Astuti, S.Sos.", role: "Wakil Kepala Sekolah Bidang Humas" },
  { name: "Risa Assyifa, S.Psi.", role: "Staf Wakasek Humas" },
  { name: "Firman Sukma Ginanjar", role: "Sarana & Prasarana" },
];

export const guruKelas: Person[] = [
  { name: "Yuliana Herdiani, S.Psi.", role: "Guru Kelas 1A" },
  { name: "Hira Sopiyani Rahayu, S.Pd.", role: "Guru Kelas 1B" },
  { name: "Fauziah Utari, S.Pd.", role: "Guru Kelas 1C" },
  { name: "Siti Sonia Asydah, S.I.Kom.", role: "Co-Teacher Kelas 1" },
  { name: "Riry Agustin Nadia, S.Psi.", role: "Guru Kelas 2A" },
  { name: "Imelda Bernika Widyastuti, S.Pd.", role: "Guru Kelas 2B" },
  { name: "Elva Siti Fatimah, M.Pd.", role: "Guru Kelas 2C" },
  { name: "Eko Raya Rahman, S.Pd.", role: "Guru Kelas 3A" },
  { name: "Zahra Elmaulida, S.Pd.", role: "Guru Kelas 3B" },
  { name: "Kenanga Rahma Sadikin, S.Pd.", role: "Guru Kelas 3C" },
  { name: "Kikit Rizqillah, S.Psi.", role: "Co-Teacher Kelas 3" },
  { name: "Nabilah Azhar, S.Psi.", role: "Guru Kelas 4A" },
  { name: "Tria Wahyuni, S.Pd.", role: "Guru Kelas 4B", photo: "/images/guru/tria-wahyuni.webp" },
  { name: "Mia Rahmawati, S.Pd.", role: "Guru Kelas 5A" },
  { name: "Fitria Nur Hasannah, S.Sos.", role: "Guru Kelas 5B" },
  { name: "Muhamad Arifin, M.Pd.", role: "Guru Kelas 6A" },
  { name: "Nida Aulia Rahmah, S.Pd.", role: "Guru Kelas 6B" },
];

export const guruMapel: Person[] = [
  { name: "Azzahra Shabrina Salsabila, S.Pd.", role: "Guru PAI" },
  { name: "Syahrul Sani Awaludin, S.Pd.I.", role: "Guru PAI, Tahsin & Tahfidz", photo: "/images/guru/syahrul-sani-awaludin.webp" },
  { name: "Nita Puspitasari, S.Psi.", role: "Guru PPKn & IPAS (IPA)", photo: "/images/guru/nita-puspitasari.webp" },
  { name: "Tria Wahyuni, S.Pd.", role: "Guru PPKn & IPAS (IPA)", photo: "/images/guru/tria-wahyuni.webp" },
  { name: "Nida Aulia Rahmah, S.Pd.", role: "Guru Bahasa Indonesia" },
  { name: "Eka Fransisca Yulianie, S.TP., M.Pd.", role: "Guru Matematika", photo: "/images/guru/eka-fransisca-yulianie.webp" },
  { name: "Nabilah Azhar, S.Psi.", role: "Guru Matematika" },
  { name: "Risa Assyifa, S.Psi.", role: "Guru Matematika" },
  { name: "Amelina Janani, S.Pd.", role: "Guru Matematika" },
  { name: "Mia Rahmawati, S.Pd.", role: "Guru IPAS (IPS)" },
  { name: "Khodijah Musthofakillah J., S.Pd.", role: "Guru Bahasa Inggris" },
  { name: "Riksandi Ihza Nugraha, S.Pd.", role: "Guru Bahasa Inggris", photo: "/images/guru/riksandi-ihza-nugraha.webp" },
  { name: "Agung Pujiana, S.Pd.", role: "Guru Seni & Budaya" },
  { name: "Herdy Agrestiansyah, S.Pd.", role: "Guru PJOK" },
  { name: "Syifa Nurul Fadhilah, S.Or.", role: "Guru PJOK" },
  { name: "Mohamad Danil Rizaldi, S.Pd.", role: "Guru Bahasa Sunda" },
  { name: "Widi Astuti, S.Sos.", role: "Guru Tahsin & Tahfidz" },
  { name: "Ammar", role: "Guru Tahsin & Tahfidz" },
  { name: "Fitria Nur Hasannah, S.Sos.", role: "Guru Tahsin & Tahfidz" },
  { name: "Alya Huriah Assegaff, S.Ag.", role: "Guru Tahsin & Tahfidz", photo: "/images/guru/alya-huriah-assegaff.webp" },
];

export const guruLssc: Person[] = [
  { name: "Mega Desianti, S.Pd.", role: "Guru LSU Kelas 1" },
  { name: "Farah Hilmi Azizah, S.Pd.", role: "Guru LSU Kelas 1" },
  { name: "Asep Ridwan Nugraha, S.Psi.", role: "Guru LSU Kelas 1" },
  { name: "Alia Halima Sadiyah, S.Ag.", role: "Guru LSU Kelas 2" },
  { name: "Iman Nurhadi, S.Pd.", role: "Guru LSU Kelas 2" },
  { name: "Ratna Wati, S.Ag.", role: "Guru LSU Kelas 2" },
  { name: "Rina Lestari, S.Psi.", role: "Guru LSU Kelas 2" },
  { name: "Faiz Ziaurrohman Aljihadi, S.E.", role: "Guru LSU Kelas 3" },
  { name: "Selly Septiasti Luthfi, S.Psi.", role: "Guru LSU Kelas 3", photo: "/images/guru/selly-septiasti-luthfi.webp" },
  { name: "Siska Marcelina, S.Pd.", role: "Guru LSU Kelas 4" },
  { name: "Muhammad Fiki Nugraha, S.Ag.", role: "Guru LSU Kelas 4" },
  { name: "Safitri Nurmawati, S.Pd.", role: "Guru LSU Kelas 4" },
  { name: "Rani Mandasari, S.Pd.", role: "Guru LSU Kelas 5" },
  { name: "Zakiah Nur Ramadhan, S.Psi.", role: "Guru Drilling" },
];

export const stafTu: Person[] = [
  { name: "Mamay Himayati, S.Pd.", role: "Staf Keuangan" },
  { name: "Diksi Silfia Pazrin, S.E.", role: "Staf Tata Usaha" },
  { name: "Yani Suharyani, A.Md.", role: "Staf Tata Usaha" },
];

export const stafIt: Person[] = [
  { name: "Bella Milati Kamila, S.S.I.", role: "Pustakawan" },
  { name: "Hilma Nur Falia, S.S.", role: "Tim Media" },
  { name: "Rizki Nur Alif", role: "Staf IT" },
];

export const stafCaraka: Person[] = [
  { name: "Dudi Heryanto", role: "Caraka" },
  { name: "Yuli Yulianto", role: "Caraka" },
  { name: "Gilang Nugraha Yudha", role: "Caraka", photo: "/images/guru/gilang-nugraha-yudha.webp" },
];

export const stafSecurity: Person[] = [
  { name: "Cecep Saepul Rohman", role: "Security" },
  { name: "Engkus Kusnadi", role: "Security", photo: "/images/guru/engkus-kusnadi.webp" },
  { name: "Inu Hasan Sugiwan", role: "Security", photo: "/images/guru/inu-hasan-sugiwan.webp" },
];

export const totalOrang = 61;
