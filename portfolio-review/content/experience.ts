export type ExperienceEntry = {
  organization: string;
  role: string;
  roleId?: string;
  period: string;
  periodId?: string;
  description?: string;
  descriptionId?: string;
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
    description:
      "An amateur tennis community in Jakarta that makes the sport more accessible through digitally coordinated activities for players from beginner to intermediate levels. In Community Operations & Member Relations, I supported daily session delivery, venue and coach coordination, member communication, and activities that help members connect.",
    descriptionId:
      "Komunitas tenis amatir di Jakarta yang memperluas akses olahraga tenis melalui kegiatan terkoordinasi secara digital bagi pemain dari tingkat pemula hingga menengah. Di Divisi Operasional Komunitas & Hubungan Anggota, saya mendukung pelaksanaan sesi rutin, koordinasi lapangan dan pelatih, komunikasi anggota, serta kegiatan yang mempererat hubungan antaranggota.",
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
    description:
      "A local office of Indonesia’s Ministry of Religious Affairs serving communities in Bekasi City. As a Public Relations Intern, I supported public and internal communications, digital content, activity documentation, official information, and event operations.",
    descriptionId:
      "Kantor wilayah Kementerian Agama Republik Indonesia yang melayani masyarakat di Kota Bekasi. Sebagai Magang Hubungan Masyarakat, saya mendukung komunikasi publik dan internal, konten digital, dokumentasi kegiatan, informasi resmi, serta operasional acara.",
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
