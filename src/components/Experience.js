import React from "react";
import { motion } from "framer-motion";
import "./Experience.css";
import { useLanguage } from "../LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const rawExperiences = [
  {
    roleId: "IT Programmer",
    roleEn: "IT Programmer",
    typeId: "Full-time",
    typeEn: "Full-time",
    company: "PT Reycom Document Solution · Tambun, Bekasi",
    dateId: "2026 - Sekarang",
    dateEn: "2026 - Present",
    mark: "RDS",
    pointsId: [
      "Mengembangkan aplikasi desktop berbasis .NET C# untuk otomatisasi pembuatan dokumen PDF.",
      "Mengolah data Excel dan TXT serta mengimplementasikan fitur sequence number, barcode, dan QR Code.",
      "Menganalisis kebutuhan user dan mengimplementasikan template dokumen ke dalam sistem sesuai spesifikasi.",
    ],
    pointsEn: [
      "Developed .NET C#-based desktop applications to automate PDF document generation.",
      "Processed Excel and TXT data and implemented sequence number, barcode, and QR Code features.",
      "Analyzed user requirements and implemented document templates into the system according to specifications.",
    ],
  },
  {
    roleId: "IT Governance Officer",
    roleEn: "IT Governance Officer",
    typeId: "Kontrak",
    typeEn: "Contract",
    company: "PT Link Net Tbk · Tangerang",
    dateId: "Mar 2026 - Jun 2026",
    dateEn: "Mar 2026 - Jun 2026",
    mark: "LN",
    pointsId: [
      "Mendukung implementasi tata kelola TI melalui pengelolaan dokumentasi, administrasi sistem, dan koordinasi dengan vendor maupun tim internal.",
      "Melakukan pengumpulan, validasi, dan pengelolaan data untuk mendukung evaluasi, kepatuhan, dan pengelolaan risiko TI.",
      "Menyusun laporan dan dokumentasi sebagai pendukung operasional, audit, serta peningkatan proses bisnis.",
    ],
    pointsEn: [
      "Supported IT governance implementation through documentation management, system administration, and vendor/team coordination.",
      "Collected, validated, and managed data for evaluation, compliance, and IT risk management.",
      "Prepared reports and documentation to support operational, audit, and business process improvements.",
    ],
  },
  {
    roleId: "Frontend Developer",
    roleEn: "Frontend Developer",
    typeId: "Magang",
    typeEn: "Internship",
    company: "PT Bank Negara Indonesia (Persero) Tbk · Jakarta Barat",
    dateId: "Jan 2026 - Mar 2026",
    dateEn: "Jan 2026 - Mar 2026",
    mark: "BNI",
    pointsId: [
      "Mengembangkan dan menyempurnakan antarmuka pengguna (UI) aplikasi web internal menggunakan Next.js, memperbaiki kendala fungsional, serta mengintegrasikan pembaruan kode terbaru dari GitLab agar aplikasi tetap berfungsi sesuai kebutuhan sistem.",
      "Mengintegrasikan dan menguji REST API menggunakan Swagger dan Postman untuk mendukung komunikasi data antara frontend dan backend.",
      "Mendokumentasikan hasil unit testing dengan mengidentifikasi kesesuaian maupun ketidaksesuaian fungsi terhadap kebutuhan sistem.",
    ],
    pointsEn: [
      "Enhanced the user interface (UI) of an internal web application using Next.js, resolved functional issues, and incorporated the latest code updates from GitLab to maintain application functionality and alignment with system requirements.",
      "Integrated and tested REST APIs using Swagger and Postman to support frontend-backend data communication.",
      "Documented unit testing results, identifying functional compliance and discrepancies against system requirements.",
    ],
  },
  {
    roleId: "IT Governance & System Development",
    roleEn: "IT Governance & System Development",
    typeId: "Magang",
    typeEn: "Internship",
    company: "PTP Non Petikemas (Pelindo Group) · Jakarta Utara",
    dateId: "Jan 2025 - Jan 2026",
    dateEn: "Jan 2025 - Jan 2026",
    mark: "PTP",
    pointsId: [
      "Membangun aplikasi internal Tally HBT menggunakan Laravel dengan menerapkan tahapan SDLC.",
      "Mendukung penyusunan SOP, Work Instruction, dan dokumentasi tata kelola TI berbasis COBIT 2019.",
      "Menyusun Post Implementation Review serta mendukung administrasi dan dokumentasi Divisi Sistem Informasi.",
    ],
    pointsEn: [
      "Built internal web application Tally HBT using Laravel implementing SDLC phases.",
      "Supported preparation of SOPs, Work Instructions, and COBIT 2019-based IT governance documentation.",
      "Prepared Post Implementation Reviews and supported IT Division administration.",
    ],
  },
  {
    roleId: "System Analyst · MSIB Batch 5",
    roleEn: "System Analyst · MSIB Batch 5",
    typeId: "Magang",
    typeEn: "Internship",
    company: "PT Kalbe Farma Tbk · Cikarang",
    dateId: "Feb 2024 - Jun 2024",
    dateEn: "Feb 2024 - Jun 2024",
    mark: "KF",
    pointsId: [
      "Menganalisis kebutuhan bisnis dan menyusun Functional Design Specification untuk proyek Waste Management.",
      "Menyusun Operational Qualification untuk mendukung validasi sistem e-Approval.",
    ],
    pointsEn: [
      "Analyzed business requirements and created Functional Design Specifications for Waste Management project.",
      "Prepared Operational Qualifications to support e-Approval system validation.",
    ],
  },
  {
    roleId: "Full Stack Developer",
    roleEn: "Full Stack Developer",
    typeId: "Magang",
    typeEn: "Internship",
    company: "BPTI UHAMKA · Jakarta Timur",
    dateId: "Apr 2023 - Jul 2023",
    dateEn: "Apr 2023 - Jul 2023",
    mark: "BPTI",
    pointsId: [
      "Membangun Sistem Informasi Beasiswa berbasis web menggunakan Laravel dan Bootstrap.",
      "Melakukan analisis kebutuhan, pengembangan fitur, pengujian, serta optimasi website melalui SEO.",
    ],
    pointsEn: [
      "Built web-based Scholarship Information System using Laravel and Bootstrap.",
      "Executed requirements analysis, feature development, testing, and SEO website optimizations.",
    ],
  },
];

const statusClassMap = {
  Kontrak: "contract",
  Contract: "contract",
  "Full-time": "fulltime",
};

export default function Experience() {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="page-section">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">{t.experience.eyebrow}</span>
          <h2 className="section-title">{t.experience.title}</h2>
        </div>
        <div className="experience-grid">
          {rawExperiences.map((exp, index) => {
            const role = lang === "en" ? exp.roleEn : exp.roleId;
            const type = lang === "en" ? exp.typeEn : exp.typeId;
            const date = lang === "en" ? exp.dateEn : exp.dateId;
            const points = lang === "en" ? exp.pointsEn : exp.pointsId;
            const statusClass = statusClassMap[type] || "internship";

            return (
              <motion.article
                className={`card experience-card ${index === 0 ? "featured" : ""}`}
                key={`${exp.company}-${exp.roleId}`}
                custom={index}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                variants={cardVariants}
              >
                <div className="experience-card-header">
                  <div className="experience-identity">
                    <span className={`company-mark company-mark-${index + 1}`} aria-label={exp.company}>
                      {exp.mark}
                    </span>

                    <div className="experience-title-block">
                      <h3>{role}</h3>
                      <div className="company">{exp.company}</div>
                    </div>
                  </div>

                  <div className="experience-side-meta">
                    <span className={`experience-status ${statusClass}`}>
                      {type}
                    </span>
                    <span className="date">{date}</span>
                  </div>
                </div>

                <div className="experience-card-body">
                  <div className="experience-divider" />
                  <ul className="experience-points">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
