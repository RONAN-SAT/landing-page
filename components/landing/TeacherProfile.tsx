"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SiteNav from "@/components/landing/SiteNav";
import SiteFooter from "@/components/landing/SiteFooter";
import { FacebookIcon } from "@/components/landing/icons";
import { TEACHER_FB_URL } from "@/components/landing/DaNangClasses";
import {
  affiliations,
  SAT_REPORT_SRC,
  VINUNI_LETTER_SRC,
} from "@/components/landing/teacher";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Brain,
  Calculator,
  BookOpen,
  GraduationCap,
  Trophy,
  Users,
  Sparkles,
} from "lucide-react";

// Soft brand-pastel blobs drifting behind the hero. Positions are % of the
// hero; each blob loops through a few offsets so the gradient keeps shifting.
const heroBlobs = [
  { color: "#BCCE75", size: "38rem", top: "-10%", left: "45%", x: [0, -80, 40, 0], y: [0, 60, -30, 0], duration: 18 },
  { color: "#DBE8FB", size: "34rem", top: "30%", left: "65%", x: [0, 60, -50, 0], y: [0, -50, 40, 0], duration: 22 },
  { color: "#FBDAE3", size: "30rem", top: "45%", left: "30%", x: [0, 70, -40, 0], y: [0, -40, 30, 0], duration: 20 },
  { color: "#FBE1D3", size: "26rem", top: "-5%", left: "80%", x: [0, -50, 30, 0], y: [0, 70, 20, 0], duration: 24 },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-40 pb-16 px-6">
      {/* Not clipped to the hero: the blobs run past its bottom edge and fade
          out under a mask, so the colour dissolves into the next section. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-64 -z-10"
        style={{
          maskImage: "linear-gradient(to bottom, black 55%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent)",
        }}
        aria-hidden="true"
      >
        {heroBlobs.map((b) => (
          <motion.div
            key={b.color}
            className="absolute rounded-full blur-3xl opacity-80 mix-blend-multiply"
            style={{ backgroundColor: b.color, width: b.size, height: b.size, top: b.top, left: b.left }}
            animate={reduceMotion ? undefined : { x: b.x, y: b.y, scale: [1, 1.12, 0.95, 1] }}
            transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="inline-flex items-center gap-2 bg-white border-2 border-[#0f0e0e] px-4 py-2 rounded-full mb-8 brutal-shadow-sm rotate-[-2deg]"
        >
          <Award className="w-4 h-4" />
          <span className="font-bold text-sm uppercase tracking-wider">
            Founder, Admin Ronan SAT
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-[8.5rem] leading-[0.88] font-display font-black uppercase tracking-tighter"
        >
          Trần Vũ <br />
          <span className="inline-block mt-3 bg-[#BCCE75] px-5 py-1 border-4 border-[#0f0e0e] rounded-2xl brutal-shadow-lg rotate-1">
            Mạnh Đức
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-xl md:text-2xl font-medium text-[#0f0e0e]/80 max-w-2xl text-balance"
        >
          Chắc bạn đã biết đến mình.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link href="/classes/foundation" className="group relative w-full sm:w-auto">
            <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
            <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] border-4 border-[#0f0e0e] px-7 py-4 rounded-2xl text-lg font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
              Học cùng mình
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          <Link
            href={TEACHER_FB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full sm:w-auto"
          >
            <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
            <div className="relative flex items-center justify-center gap-2 bg-white border-4 border-[#0f0e0e] px-7 py-4 rounded-2xl text-lg font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
              <FacebookIcon className="w-5 h-5" />
              Facebook
            </div>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="relative z-10 max-w-6xl w-full mx-auto mt-20"
      >
        <p className="font-bold text-sm uppercase tracking-wider text-[#0f0e0e]/60 mb-6">
          Làm việc và nghiên cứu cùng
        </p>
        <ul className="flex flex-wrap items-center gap-x-14 gap-y-6">
          {affiliations.map((a) => (
            <li key={a.name}>
              <Image
                loading="eager"
                src={a.logo}
                alt={`Logo ${a.name}`}
                width={a.width}
                height={a.height}
                className={`${a.logoClassName} w-auto max-w-full object-contain`}
              />
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};

const scoreGroups = [
  {
    title: "Điểm bài thi",
    range: "10–40",
    items: [
      { score: "39", label: "Reading" },
      { score: "40", label: "Writing and Language" },
      { score: "40", label: "Math" },
    ],
  },
  {
    title: "Điểm phân tích liên môn",
    range: "10–40",
    items: [
      { score: "39", label: "Analysis in History/Social Studies" },
      { score: "40", label: "Analysis in Science" },
    ],
  },
  {
    title: "Điểm kỹ năng",
    range: "1–15",
    items: [
      { score: "15", label: "Command of Evidence" },
      { score: "14", label: "Words in Context" },
      { score: "15", label: "Expression of Ideas" },
      { score: "15", label: "Standard English Conventions" },
      { score: "15", label: "Heart of Algebra" },
      { score: "15", label: "Problem Solving and Data Analysis" },
      { score: "15", label: "Passport to Advanced Math" },
    ],
  },
];

const ScoreReport = () => (
  <section className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <div className="inline-flex items-center gap-2 bg-[#DBE8FB] border-2 border-[#0f0e0e] px-4 py-1.5 rounded-full brutal-shadow-sm font-bold text-sm uppercase tracking-wider rotate-[-1deg] mb-6">
        <BadgeCheck className="w-4 h-4" />
        Bảng điểm SAT · 27/08/2022
      </div>
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight mb-12">
        1590 trên <span className="text-[#DBE8FB] text-outline" style={{ WebkitTextStroke: "2px #0f0e0e" }}>1600.</span>
      </h2>
      {/* Both columns stretch to the same height: the report card centres the
          scan on its paper, the score groups split the remaining height. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <Link
          href={SAT_REPORT_SRC}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow overflow-hidden transition-transform hover:-translate-y-1 hover:-translate-x-1"
        >
          <div className="flex-1 flex items-center justify-center p-4">
            <Image
              src={SAT_REPORT_SRC}
              alt="Bảng điểm SAT College Board của Trần Vũ Mạnh Đức: tổng 1590, 790 Đọc và Viết, 800 Toán"
              width={1275}
              height={1650}
              className="w-full h-auto"
            />
          </div>
          <div className="flex items-center justify-between gap-2 border-t-4 border-[#0f0e0e] bg-[#DBE8FB] px-5 py-3 font-bold text-sm uppercase tracking-wide">
            Xem bảng điểm gốc
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
        <div className="flex flex-col gap-6">
          {scoreGroups.map((g) => (
            <div
              key={g.title}
              className="flex-1 flex flex-col justify-center bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-5"
            >
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h3 className="text-lg font-display font-black uppercase tracking-tight">
                  {g.title}
                </h3>
                <span className="text-xs font-bold text-[#0f0e0e]/60 shrink-0">
                  Thang {g.range}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {g.items.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-center gap-2 bg-[#f4efe6] border-2 border-[#0f0e0e] rounded-xl px-3 py-1.5"
                  >
                    <span className="font-display font-black text-xl w-7 shrink-0">
                      {it.score}
                    </span>
                    <span className="font-medium text-xs leading-tight">
                      {it.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Research = () => (
  <section className="py-24 px-6 bg-[#0f0e0e] text-[#f4efe6]">
    <div className="max-w-5xl mx-auto">
      <div className="inline-flex items-center gap-2 bg-[#BCCE75] text-[#0f0e0e] border-2 border-[#0f0e0e] px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider rotate-[-2deg] mb-6">
        <Brain className="w-4 h-4" />
        Làm việc & nghiên cứu
      </div>
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight mb-6">
        Dữ liệu, <span className="text-[#BCCE75]">ngoài lớp học.</span>
      </h2>
      <p className="text-lg md:text-xl font-medium text-gray-300 max-w-2xl mb-12">
        Ngoài việc dạy SAT, Mạnh Đức làm việc và nghiên cứu về khoa học dữ liệu. Cách tư
        duy dựa trên dữ liệu đó cũng là nền móng cho hệ thống phân tích điểm
        của Ronan SAT.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {affiliations.map((a, i) => (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white text-[#0f0e0e] border-4 border-[#0f0e0e] rounded-3xl p-6 flex flex-col"
          >
            <div className="h-24 flex items-center justify-center px-5">
              <Image
                src={a.logo}
                alt={`Logo ${a.name}`}
                width={a.width}
                height={a.height}
                className={`${a.logoClassName} w-auto max-w-full object-contain`}
              />
            </div>
            <h3 className="mt-5 text-2xl font-display font-black uppercase tracking-tight">
              {a.name}
            </h3>
            <p className="mt-2 font-medium text-gray-700">{a.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const hust = affiliations.find((a) => a.name.startsWith("HUST"))!;

const Education = () => (
  <section className="py-24 px-6">
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      <div className="bg-white border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-10 flex flex-col">
        <div className="inline-flex w-fit items-center gap-2 bg-[#BCCE75] border-2 border-[#0f0e0e] px-3 py-1 rounded-full brutal-shadow-sm font-bold text-xs uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" />
          Học vấn
        </div>
        <div className="mt-8 h-14 flex items-center">
          <Image
            src={hust.logo}
            alt={`Logo ${hust.name}`}
            width={hust.width}
            height={hust.height}
            className="max-h-12 w-auto object-contain"
          />
        </div>
        <h2 className="mt-6 text-3xl md:text-4xl font-display font-black uppercase tracking-tight leading-[0.95]">
          Khoa học Dữ liệu
        </h2>
        <p className="mt-4 text-lg font-medium text-gray-700">
          Cử nhân Khoa học Dữ liệu, Đại học Bách khoa Hà Nội.
        </p>
      </div>
      <div className="bg-white border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-10 flex flex-col sm:flex-row gap-6 items-start">
        <Link
          href={VINUNI_LETTER_SRC}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block shrink-0 w-36"
        >
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <Image
            src={VINUNI_LETTER_SRC}
            alt="Thư mời nhập học kèm học bổng 100% học phí VinUni của Trần Vũ Mạnh Đức"
            width={240}
            height={339}
            className="relative w-full h-auto border-4 border-[#0f0e0e] rounded-2xl transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1"
          />
        </Link>
        <div>
          <div className="inline-flex items-center gap-2 bg-[#FBE1D3] border-2 border-[#0f0e0e] px-3 py-1 rounded-full brutal-shadow-sm font-bold text-xs uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            Học bổng
          </div>
          <h2 className="mt-4 text-2xl md:text-3xl font-display font-black uppercase tracking-tight leading-[0.95]">
            Học bổng 100% học phí VinUni
          </h2>
          <p className="mt-4 font-medium text-gray-700">
            Trúng tuyển VinUni kèm học bổng tài năng 100% học phí năm học
            2023–2024. Nhấn vào ảnh để xem thư mời gốc.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const teaching = [
  {
    icon: Sparkles,
    bg: "#BCCE75",
    title: "Xây dựng Ronan SAT",
    body: "Duy trì Ronan SAT từ năm 2022: ngân hàng đề, mô phỏng bài thi thật và hệ thống phân tích lỗi sai theo từng kỹ năng.",
  },
  {
    icon: Users,
    bg: "#FBDAE3",
    title: "Trực tiếp đứng lớp",
    body: "Chỉ nhận một lớp mỗi khoá vì đang nghiên cứu ở nhiều nơi. Nhờ vậy, mỗi học viên được theo sát đến điểm số mục tiêu.",
  },
  {
    icon: Calculator,
    bg: "#DBE8FB",
    title: "Tự học trong 2 tháng",
    body: "Tự ôn và đạt 1590 sau 2 tháng: 800/800 Toán, 15/15 ở cả ba nhóm kỹ năng Toán. Lộ trình dạy được rút ra từ chính cách học đó.",
  },
  {
    icon: BookOpen,
    bg: "#FBE1D3",
    title: "Đọc và Viết 790/800",
    body: "40/40 Writing and Language, 39/40 Reading. Hiểu rõ những bẫy mà học sinh Việt Nam hay gặp.",
  },
];

const Teaching = () => (
  <section className="pb-24 px-6">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight mb-12">
        Tại Ronan SAT
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teaching.map((t) => (
          <div
            key={t.title}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8"
          >
            <div
              className="border-2 border-[#0f0e0e] p-3 rounded-full inline-flex brutal-shadow-sm mb-5"
              style={{ backgroundColor: t.bg }}
            >
              <t.icon className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-black uppercase tracking-tight">
              {t.title}
            </h3>
            <p className="mt-3 font-medium text-gray-700">{t.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Cta = () => (
  <section className="pb-32 px-6">
    <div className="max-w-5xl mx-auto bg-[#BCCE75] border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-14 text-center">
      <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight">
        Học SAT cùng Mạnh Đức
      </h2>
      <p className="mt-4 text-lg font-medium text-[#0f0e0e]/80 max-w-xl mx-auto">
        Xem các lớp đang mở hoặc nhắn trực tiếp để được tư vấn lộ trình.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/classes/foundation" className="group relative w-full sm:w-auto">
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <div className="relative flex items-center justify-center gap-2 bg-white border-4 border-[#0f0e0e] px-8 py-4 rounded-2xl text-lg font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
            Xem lớp học
            <ArrowRight className="w-5 h-5" />
          </div>
        </Link>
        <Link
          href={TEACHER_FB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-full sm:w-auto"
        >
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <div className="relative flex items-center justify-center gap-2 bg-[#DBE8FB] border-4 border-[#0f0e0e] px-8 py-4 rounded-2xl text-lg font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
            <FacebookIcon className="w-5 h-5" />
            Nhắn Mạnh Đức
          </div>
        </Link>
      </div>
    </div>
  </section>
);

export default function TeacherProfile() {
  return (
    <div
      lang="vi"
      className="isolate min-h-screen bg-[#f4efe6] selection:bg-[#BCCE75] selection:text-[#0f0e0e] overflow-x-hidden"
    >
      <SiteNav />
      <main>
        <Hero />
        <ScoreReport />
        <Research />
        <Education />
        <Teaching />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
