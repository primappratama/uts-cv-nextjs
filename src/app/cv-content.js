"use client";

import Image from "next/image";
import { IconGitHub, IconLinkedIn, IconArrowOutward } from "./icons";
import { motion } from "framer-motion";

// --- DATA PROYEK (HARDCODED) ---
const projects = [
  {
    id: 1,
    title: "Moodly: Aplikasi Diary",
    description:
      "Aplikasi diary lintas-platform untuk mencatat mood dan kegiatan harian.",
    imageUrl: "/images/moodly-mockup.png",
    tags: ["React Native", "Expo", "Mobile"],
    githubUrl: "https://github.com/noah/moodly",
    liveUrl: null,
  },
  {
    id: 2,
    title: 'Website Kelas "Arsa Class"',
    description:
      "Sistem informasi kelas yang menampilkan profil anggota, galeri foto, dan jadwal ulang tahun.",
    imageUrl: "/images/arsa-mockup.png",
    tags: ["Next.js", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/noah/arsaclass",
    liveUrl: "https://arsaclass.com",
  },
];
// --- AKHIR DATA PROYEK ---

// --- VARIAN ANIMASI ENHANCED ---
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.2 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardFadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const scaleOnHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};
// --- AKHIR VARIAN ANIMASI ---

export default function PortfolioContent({ data }) {
  return (
    <main className="relative max-w-6xl mx-auto px-6 sm:px-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-linear-to-br from-gray-200/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-linear-to-tl from-gray-300/20 to-transparent rounded-full blur-3xl"></div>
      </div>
      {/* ================================
        BAGIAN 1: HERO - ENHANCED
        ================================
      */}
      <motion.section
        id="hero"
        className="min-h-screen flex flex-col justify-center items-start text-left relative py-20"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        {/* Profile Image with Glass Effect */}
        <motion.div
          variants={cardFadeInUp}
          initial="initial"
          animate="animate"
          {...floatingAnimation}
          className="relative mb-8"
        >
          <div className="relative">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-linear-to-br from-gray-400/30 to-gray-600/30 rounded-full blur-2xl scale-110"></div>

            {/* Glass border */}
            <div className="relative p-1 rounded-full bg-linear-to-br from-gray-200 via-white to-gray-300">
              <div className="relative p-1 rounded-sm bg-white/80 backdrop-blur-sm">
                <Image
                  src={`/${data.biodata.foto_profil}`}
                  alt="Foto Profil"
                  width={150}
                  height={150}
                  className="rounded-sm object-cover relative z-10"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Name with gradient text */}
        <motion.div variants={cardFadeInUp} className="relative">
          <h1 className="text-2xl md:text-4xl font-black text-black tracking-tight relative uppercase">
            Prima
            <span className="font-light"> Pratama Putra</span>
            <span className="text-blue-500"> .</span>
            <span className="text-blue-600">.</span>
            <span className="text-blue-800">.</span>
          </h1>
          {/* Subtle underline accent */}
          <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-linear-to-r from-gray-900 via-gray-600 to-transparent rounded-full"></div>
        </motion.div>

        <motion.p
          className="mt-8 text-2xl md:text-2xl font-semibold text-black"
          variants={cardFadeInUp}
        >
          {data.biodata.tentang_saya}
        </motion.p>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed"
          variants={cardFadeInUp}
        >
          Mahasiswa Teknik Informatika Semester 5 dan Kepala Himpunan Mahasiswa
          Informatika (HMIF). Saya terobsesi membuat produk digital yang{" "}
          <span className="font-semibold text-gray-900">
            bersih, intuitif, dan bermanfaat
          </span>
          .
        </motion.p>

        {/* CTA Buttons with glass effect */}
        <motion.div
          className="mt-12 flex flex-wrap items-center gap-4"
          variants={cardFadeInUp}
        >
          <motion.a
            href={`mailto:${data.biodata.email}`}
            className="group relative inline-flex items-center gap-2 rounded-sm bg-black px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {/* Shine effect on hover */}
            <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative">Hubungi Saya</span>
          </motion.a>

          {/* Social Icons with glass morphism */}
          <motion.a
            href={data.biodata.github_url}
            title="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-white/60 backdrop-blur-md border border-gray-200/50 text-gray-700 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-white/80 hover:border-gray-300 hover:-translate-y-1 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconGitHub className="w-5 h-5" />
          </motion.a>

          <motion.a
            href={data.biodata.linkedin_url}
            title="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-white/60 backdrop-blur-md border border-gray-200/50 text-gray-700 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-white/80 hover:border-gray-300 hover:-translate-y-1 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconLinkedIn className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.section>

      {/* ================================
        BAGIAN 2: PROYEK UNGGULAN - ENHANCED
        ================================
      */}
      <section id="proyek" className="py-32 relative">
        {/* Section Header */}
        <motion.div className="text-center mb-20" {...fadeInUp}>
          <motion.span
            className="inline-block text-xs font-bold text-gray-500 tracking-[0.2em] mb-3 px-4 py-2 rounded-full bg-gray-100/80 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            Portfolio
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mt-4 text-gray-900">
            Proyek Unggulan
          </h2>
          <div className="mt-4 mx-auto w-16 h-1.5 bg-linear-to-r from-transparent via-gray-900 to-transparent rounded-full"></div>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={cardFadeInUp}
              className="group relative"
            >
              <motion.a
                href={project.liveUrl || project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                {/* Glass Card with 3D effect */}
                <motion.div
                  className="relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-lg border border-gray-200/50 shadow-xl shadow-gray-900/5"
                  variants={scaleOnHover}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-linear-to-br from-gray-50/0 via-gray-100/0 to-gray-200/0 group-hover:from-gray-50/50 group-hover:via-gray-100/30 group-hover:to-gray-200/50 transition-all duration-500 pointer-events-none z-10"></div>

                  {/* Image Container with enhanced hover effect */}
                  <div className="relative overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 aspect-video">
                    <Image
                      src={project.imageUrl}
                      alt={`Mockup ${project.title}`}
                      width={900}
                      height={600}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-linear-to-t from-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 z-20">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                        {project.title}
                      </h3>
                      <motion.div
                        className="p-2 rounded-lg bg-gray-100/80 text-gray-600 group-hover:bg-gray-900 group-hover:text-white transition-all duration-300"
                        whileHover={{ rotate: 45, scale: 1.1 }}
                      >
                        <IconArrowOutward className="w-5 h-5" />
                      </motion.div>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-6 text-base">
                      {project.description}
                    </p>

                    {/* Tags with animation */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="px-4 py-2 rounded-lg text-xs font-semibold bg-gray-100/80 backdrop-blur-sm text-gray-700 border border-gray-200/50 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all duration-300"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: tagIndex * 0.1 }}
                          whileHover={{ scale: 1.1, y: -2 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================================
        BAGIAN 3: RIWAYAT - ENHANCED
        ================================
      */}
      <section id="resume" className="py-32 relative">
        {/* Section Header */}
        <motion.div className="text-center mb-20" {...fadeInUp}>
          <motion.span
            className="inline-block text-xs font-bold text-gray-500 tracking-[0.2em] mb-3 px-4 py-2 rounded-full bg-gray-100/80 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            Background
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mt-4 text-gray-900">
            Riwayat Singkat
          </h2>
          <div className="mt-4 mx-auto w-16 h-1.5 bg-linear-to-r from-transparent via-gray-900 to-transparent rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Pengalaman */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black text-gray-900 mb-10 flex items-center gap-3">
              <span className="w-2 h-8 bg-linear-to-b from-gray-900 to-gray-600 rounded-full"></span>
              Pengalaman
            </h3>

            <div className="space-y-8 relative">
              {/* Animated Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-linear-to-b from-gray-200 via-gray-300 to-gray-200"></div>

              {data.pengalaman.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="relative pl-8"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot with pulse effect */}
                  <motion.div
                    className="absolute left-0 top-6 w-3 h-3 rounded-full bg-gray-900 border-4 border-white shadow-lg"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      delay: index * 0.1 + 0.2,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                  >
                    <span className="absolute inset-0 rounded-full bg-gray-900 animate-ping opacity-20"></span>
                  </motion.div>

                  {/* Glass Card */}
                  <motion.div
                    className="relative bg-white/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-white/90 hover:-translate-y-1 transition-all duration-300 group"
                    whileHover={{ x: 4 }}
                  >
                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs font-bold bg-linear-to-r from-gray-100 to-gray-50 text-gray-700 border border-gray-200/50 mb-3 shadow-sm">
                      {new Date(exp.tanggal_mulai).getFullYear()} -{" "}
                      {exp.tanggal_selesai
                        ? new Date(exp.tanggal_selesai).getFullYear()
                        : "Sekarang"}
                    </span>

                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {exp.posisi}
                    </h4>

                    <p className="text-sm text-gray-600 mb-2 font-medium">
                      {exp.nama_kegiatan}
                    </p>

                    <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-semibold tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      {exp.tipe}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pendidikan */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black text-gray-900 mb-10 flex items-center gap-3">
              <span className="w-2 h-8 bg-linear-to-b from-gray-900 to-gray-600 rounded-full"></span>
              Pendidikan
            </h3>

            <div className="space-y-8 relative">
              {/* Animated Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-linear-to-b from-gray-200 via-gray-300 to-gray-200"></div>

              {data.pendidikan.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  className="relative pl-8"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot with pulse effect */}
                  <motion.div
                    className="absolute left-0 top-6 w-3 h-3 rounded-full bg-gray-900 border-4 border-white shadow-lg"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      delay: index * 0.1 + 0.2,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                  >
                    <span className="absolute inset-0 rounded-full bg-gray-900 animate-ping opacity-20"></span>
                  </motion.div>

                  {/* Glass Card */}
                  <motion.div
                    className="relative bg-white/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-white/90 hover:-translate-y-1 transition-all duration-300 group"
                    whileHover={{ x: 4 }}
                  >
                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs font-bold bg-linear-to-r from-gray-100 to-gray-50 text-gray-700 border border-gray-200/50 mb-3 shadow-sm">
                      {edu.tahun_mulai} - {edu.tahun_selesai}
                    </span>

                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {edu.nama_institusi}
                    </h4>

                    <p className="text-sm text-gray-600 font-medium">
                      {edu.jenjang} - {edu.jurusan}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================
        BAGIAN 4: FOOTER - ENHANCED
        ================================
      */}
      <motion.footer
        className="relative py-24 text-center overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-linear-to-t from-gray-50 via-white to-transparent -z-10"></div>

        {/* Top Border with gradient */}
        {/* Top Border with gradient */}
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto mb-10">
            <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Mari Berkolaborasi
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Punya proyek menarik atau hanya ingin ngobrol? Saya selalu terbuka
              untuk peluang baru.
            </p>
          </div>

          {/* Social Icons with enhanced animation */}
          <div className="flex justify-center gap-4 mb-10">
            <motion.a
              href={data.biodata.github_url}
              title="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-white/70 backdrop-blur-lg border border-gray-200/50 text-gray-700 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300"
              whileHover={{ scale: 1.15, rotate: 5, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconGitHub className="w-6 h-6" />
            </motion.a>

            <motion.a
              href={data.biodata.linkedin_url}
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-white/70 backdrop-blur-lg border border-gray-200/50 text-gray-700 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300"
              whileHover={{ scale: 1.15, rotate: -5, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconLinkedIn className="w-6 h-6" />
            </motion.a>

            <motion.a
              href={`mailto:${data.biodata.email}`}
              title="Email"
              className="p-5 rounded-xl bg-white/70 backdrop-blur-lg border border-gray-200/50 text-gray-700 shadow-lg shadow-gray-900/5 hover:shadow-xl hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300"
              whileHover={{ scale: 1.15, rotate: 5, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </motion.a>
          </div>

          {/* Footer Text */}
          <div className="pt-10 border-t border-gray-200/50">
            <p className="text-sm text-gray-500 font-medium">
              Didesain dan dikembangkan oleh{" "}
              <span className="font-bold text-gray-900">@primappratama</span> •{" "}
              {new Date().getFullYear()}
            </p>
          </div>
        </motion.div>
      </motion.footer>
    </main>
  );
}
