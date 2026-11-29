export type ExperienceEntry = {
  organization: string;
  role: string;
  roleId?: string;
  period: string;
  periodId?: string;
  contextLabel: string;
  contextLabelId: string;
  context: string;
  contextId: string;
  divisionLabel: string;
  divisionLabelId: string;
  division: string;
  divisionId: string;
  bullets: string[];
  bulletsId?: string[];
  /** Photos under /public. One photo stays as a single feature image; multiple photos become a gallery. */
  images?: { src: string; alt: string }[];
  /** Optional external links shown as buttons below this experience. */
  links?: { label: string; labelId?: string; href: string }[];
  highlight?: {
    label: string;
    lines: string[];
  };
};

export const experience: ExperienceEntry[] = [
  {
    organization: "Tennis Circle Jakarta (Tennis Circle JKT)",
    role: "Community Operations & Member Relations",
    roleId: "Operasional Komunitas & Hubungan Anggota",
    period: "July 2024 - August 2026",
    periodId: "Juli 2024 - Agustus 2026",
    contextLabel: "About the community",
    contextLabelId: "Tentang komunitas",
    context:
      "Tennis Circle Jakarta (Tennis Circle JKT) is a modern amateur sports community in Jakarta, working across sports entertainment and community management. It aims to make tennis more inclusive, support a healthy sports environment, and offer digitally coordinated programs for the urban lifestyle and active players from beginner and upper-beginner to intermediate levels.",
    contextId:
      "Tennis Circle Jakarta (Tennis Circle JKT) adalah komunitas olahraga amatir modern di Jakarta yang bergerak di bidang sports entertainment dan manajemen komunitas. Komunitas ini bertujuan mempopulerkan tenis secara inklusif, menyediakan ekosistem olahraga yang sehat, serta menghadirkan program terkoordinasi secara digital untuk gaya hidup urban dan pemain aktif dari tingkat newbie, upper beginner, hingga intermediate.",
    divisionLabel: "Division",
    divisionLabelId: "Fungsi divisi",
    division:
      "Community Operations & Member Relations handled day-to-day activity delivery and participant engagement. The team coordinated venues, class schedules, and coaches; communicated with hundreds of active members; and organized welcoming on-court activities that supported member retention and connections across the community.",
    divisionId:
      "Divisi Operasional Komunitas & Hubungan Anggota menangani pelaksanaan kegiatan harian dan keterlibatan peserta. Divisi ini mengoordinasikan venue, jadwal kelas, dan pelatih; menjaga komunikasi dengan ratusan anggota aktif; serta merancang kegiatan lapangan yang nyaman untuk mendukung loyalitas dan hubungan antaranggota.",
    images: [
      {
        src: "/images/experience/tennis-circle.jpeg",
        alt: "Tennis Circle Jakarta members posing together on a tennis court at sunset",
      },
      {
        src: "/images/experience/tennis-circle2.jpeg",
        alt: "Brand partner event organized with Tennis Circle",
      },
    ],
    bullets: [
      "Led weekly play sessions for 150+ active members across Jakarta courts and managed digital registration, schedules, and participant communication.",
      "Coordinated court readiness, coach availability, balls, and ball crew; hosted sessions on court and kept player rotations fair and on schedule.",
      "Led end-to-end planning, budgeting, and on-site delivery for inter-club tournaments, joint practice sessions, and community events.",
      "Delivered on-court brand activations with Dunlop, Wardah, and La Roche-Posay, including product support and classes matched to participants’ skill levels.",
    ],
    bulletsId: [
      "Memimpin sesi main bersama mingguan untuk 150+ anggota aktif di berbagai lapangan Jakarta serta mengelola pendaftaran digital, jadwal, dan komunikasi peserta.",
      "Mengoordinasikan kesiapan lapangan, ketersediaan pelatih, bola, dan ballboy; menjadi host di lapangan serta menjaga rotasi bermain tetap adil dan tepat waktu.",
      "Memimpin perencanaan, penyusunan anggaran, dan pelaksanaan di lapangan untuk turnamen antarklub, latihan bersama, dan acara komunitas.",
      "Menjalankan aktivasi merek di lapangan bersama Dunlop, Wardah, dan La Roche-Posay, termasuk dukungan produk dan kelas sesuai tingkat kemampuan peserta.",
    ],
  },
  {
    organization: "Kementerian Agama Kota Bekasi",
    role: "Public Relations Intern",
    roleId: "Magang Hubungan Masyarakat",
    period: "Dec 2025 – Feb 2026",
    contextLabel: "About the institution",
    contextLabelId: "Tentang instansi",
    context:
      "The Bekasi City Office is a regional government office under Indonesia’s Ministry of Religious Affairs. It provides religious services, guidance, and community support in Bekasi City, with responsibilities that include public information, interfaith harmony, and public accountability.",
    contextId:
      "Kementerian Agama Kota Bekasi merupakan instansi vertikal di bawah Kementerian Agama Republik Indonesia yang memberikan pelayanan, bimbingan, dan pembinaan keagamaan bagi masyarakat Kota Bekasi. Instansi ini juga menjalankan tanggung jawab terkait keterbukaan informasi, kerukunan antarumat beragama, dan akuntabilitas publik.",
    divisionLabel: "Public relations function",
    divisionLabelId: "Fungsi hubungan masyarakat",
    division:
      "The Public Relations unit supported strategic public and internal communications and the institution’s public image. Its work included responding to information issues, maintaining official social media and website channels, documenting official activities, and preparing reports and news releases for the public and media.",
    divisionId:
      "Unit Hubungan Masyarakat mendukung komunikasi strategis publik dan internal serta citra instansi. Fungsinya mencakup penanganan isu informasi, pengelolaan media sosial dan website resmi, dokumentasi kegiatan kedinasan, serta penyusunan laporan dan rilis berita untuk masyarakat dan media.",
    images: [
      {
        src: "/images/experience/kemenag.jpeg",
        alt: "Eriel with a colleague in front of the information center sign at Kementerian Agama Kota Bekasi",
      },
    ],
    bullets: [
      "Created daily digital publications, policy infographics, and religious education content using Canva, Word, and Excel.",
      "Photographed and recorded official activities, then edited videos in CapCut for the office’s social media feed and reels.",
      "Drafted official letters and internal memos, and organized and digitized activity records for the publication archive.",
      "Supported the technical setup and on-site delivery of coordination meetings, seminars, and religious events, troubleshooting computer and presentation equipment when needed.",
    ],
    bulletsId: [
      "Membuat publikasi digital harian, infografis kebijakan, dan konten edukasi keagamaan menggunakan Canva, Word, dan Excel.",
      "Mengambil foto dan video kegiatan kedinasan, lalu menyunting video dengan CapCut untuk feed dan reels media sosial kantor.",
      "Menyusun draf surat resmi dan memo internal serta merapikan dan mendigitalisasi catatan kegiatan untuk arsip publikasi.",
      "Mendukung persiapan teknis dan pelaksanaan rapat koordinasi, seminar, dan acara keagamaan serta menangani kendala komputer dan perangkat presentasi di lokasi.",
    ],
    links: [
      {
        label: "View Internship Evaluation",
        labelId: "Lihat Penilaian Magang",
        href: "https://drive.google.com/file/d/1UYElqOzgel5rwtICwx0W4mcriKPoCica/view?usp=drive_link",
      },
    ],
  },
];
