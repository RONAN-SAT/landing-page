"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SiteNav from "@/components/landing/SiteNav";
import SiteFooter from "@/components/landing/SiteFooter";
import {
  TEACHER_FB_URL,
  TeacherSection,
} from "@/components/landing/DaNangClasses";
import {
  CheckCircle2,
  ClipboardCheck,
  Flag,
  GraduationCap,
  ShieldCheck,
  UserPlus,
  FileText,
  PenLine,
  Trophy,
  DoorOpen,
  MailCheck,
} from "lucide-react";

// Registration form for the March (tháng 3) class.
const REGISTER_URL =
  "https://learn.ronansat.com/forms/frm_34a7a34e01414ed38fe5e9a3cf130e4a";
const PLATFORM_AUTH_URL = "https://learn.ronansat.com/auth";

type StageStatus = "current" | "upcoming";

// Dates are optional. Fill in `date` once confirmed; stages without one show
// "Sẽ thông báo". Set status to move the "đang diễn ra" marker.
const stages: {
  title: string;
  body: string;
  date?: string;
  status: StageStatus;
  icon: typeof DoorOpen;
}[] = [
  {
    title: "Mở đơn & nhận đăng ký",
    body: "Điền đơn đăng ký giữ chỗ cho Lớp tháng 3 Foundation – Đà Nẵng. Đơn được nhận ngay bây giờ.",
    date: "22/12/2026",
    status: "current",
    icon: DoorOpen,
  },
  {
    title: "Thi đầu vào",
    body: "Làm một đề full length trên nền tảng Ronan SAT. Học viên có IELTS 7.0+ hoặc SAT 1300+ được miễn bước này.",
    date: "1/3/2027 – 10/3/2027",
    status: "upcoming",
    icon: ClipboardCheck,
  },
  {
    title: "Thông báo & xác nhận nhập học",
    body: "Ronan SAT thông báo kết quả và xác nhận nhập học cho các bạn được nhận vào lớp.",
    date: "11/3/2027",
    status: "upcoming",
    icon: MailCheck,
  },
  {
    title: "Khai giảng lớp tháng 3",
    body: "Lớp bắt đầu với giáo viên Trần Vũ Mạnh Đức, lộ trình cá nhân hoá trên nền tảng Ronan SAT.",
    date: "15/3/2027",
    status: "upcoming",
    icon: Flag,
  },
];

const testSteps = [
  {
    icon: UserPlus,
    title: "Tạo tài khoản",
    body: "Tạo tài khoản trên nền tảng Ronan SAT.",
  },
  {
    icon: FileText,
    title: "Chọn 1 đề full length",
    body: "Chọn bất kỳ một đề full length trong ngân hàng đề.",
  },
  {
    icon: PenLine,
    title: "Làm bài",
    body: "Làm trọn vẹn đề đã chọn trong một lần thi.",
  },
  {
    icon: Trophy,
    title: "Nhận điểm cao nhất",
    body: "Điểm cao nhất của bạn là điểm đầu vào được dùng để xét lớp.",
  },
];

const Hero = () => (
  <section className="relative pt-36 pb-16 px-6 overflow-hidden bg-grid-pattern">
    <div className="max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="inline-flex items-center gap-2 bg-[#BCCE75] border-2 border-[#0f0e0e] px-4 py-2 rounded-full mb-8 brutal-shadow-sm rotate-[-2deg]"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-600 opacity-75 animate-ping" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-green-700" />
        </span>
        <span className="font-bold text-sm uppercase tracking-wider">
          Đang mở đơn đăng ký
        </span>
      </motion.div>

      <h1 className="text-[2.75rem] md:text-[5rem] leading-[0.98] font-display font-black tracking-tighter text-balance">
        Lớp tháng 3
        <br />
        <span className="relative inline-block mt-3">
          <span className="relative z-10 bg-[#FBDAE3] px-6 py-2 border-4 border-[#0f0e0e] rounded-2xl brutal-shadow-lg inline-block transform -rotate-2">
            Foundation & Đà Nẵng
          </span>
        </span>
      </h1>

      <p className="mt-10 text-xl md:text-2xl max-w-2xl mx-auto font-medium text-[#0f0e0e]/80 text-balance">
        Giáo viên Trần Vũ Mạnh Đức, 1590 SAT. Nhận đăng ký giữ chỗ ngay bây
        giờ.
      </p>

      <div className="mt-12 flex justify-center">
        <Link href={REGISTER_URL} className="group relative w-full sm:w-auto">
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] border-4 border-[#0f0e0e] px-8 py-5 rounded-2xl text-xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
            <CheckCircle2 className="w-6 h-6" />
            Đăng ký giữ chỗ
          </div>
        </Link>
      </div>
    </div>
  </section>
);

const Timeline = () => (
  <section className="py-20 px-6 max-w-4xl mx-auto">
    <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-center">
      Lộ trình đăng ký
    </h2>
    <ol className="mt-12 relative">
      <div
        aria-hidden
        className="absolute left-7 top-2 bottom-2 w-1 bg-[#0f0e0e] rounded-full"
      />
      {stages.map((st, i) => {
        const Icon = st.icon;
        const current = st.status === "current";
        return (
          <motion.li
            key={st.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative pl-24 pb-10 last:pb-0"
          >
            <div
              className={`absolute left-0 top-0 w-14 h-14 rounded-2xl border-4 border-[#0f0e0e] flex items-center justify-center brutal-shadow-sm ${
                current ? "bg-[#BCCE75]" : "bg-white"
              }`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div
              className={`border-4 border-[#0f0e0e] rounded-3xl p-6 brutal-shadow ${
                current ? "bg-[#BCCE75]" : "bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display font-black text-sm uppercase tracking-wider">
                  Giai đoạn {i + 1}
                </span>
                <span
                  className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#0f0e0e] ${
                    current ? "bg-[#0f0e0e] text-white" : "bg-[#f4efe6]"
                  }`}
                >
                  {current ? "Đang diễn ra" : "Sắp tới"}
                </span>
                <span className="text-sm font-bold text-[#0f0e0e]/70">
                  {st.date ?? "Sẽ thông báo"}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-display font-black uppercase tracking-tight">
                {st.title}
              </h3>
              <p className="mt-2 font-medium text-[#0f0e0e]/80">{st.body}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  </section>
);

const Requirements = () => (
  <section className="pb-20 px-6 max-w-5xl mx-auto">
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-[#DBE8FB] border-4 border-[#0f0e0e] rounded-[2rem] brutal-shadow-lg p-8">
        <div className="w-14 h-14 bg-white border-4 border-[#0f0e0e] rounded-2xl flex items-center justify-center brutal-shadow-sm">
          <ClipboardCheck className="w-7 h-7" />
        </div>
        <h2 className="mt-5 text-2xl md:text-3xl font-display font-black uppercase tracking-tight">
          Điều kiện vào lớp
        </h2>
        <p className="mt-3 font-medium text-[#0f0e0e]/80">
          Học viên cần thi đầu vào để được xét vào lớp.
        </p>
      </div>
      <div className="bg-[#FBE1D3] border-4 border-[#0f0e0e] rounded-[2rem] brutal-shadow-lg p-8">
        <div className="w-14 h-14 bg-white border-4 border-[#0f0e0e] rounded-2xl flex items-center justify-center brutal-shadow-sm">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h2 className="mt-5 text-2xl md:text-3xl font-display font-black uppercase tracking-tight">
          Miễn thi đầu vào
        </h2>
        <ul className="mt-3 space-y-2 font-bold text-lg">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            IELTS 7.0+
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            SAT 1300+
          </li>
        </ul>
      </div>
    </div>
  </section>
);

const HowToTest = () => (
  <section className="pb-24 px-6 max-w-5xl mx-auto">
    <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-center">
      Cách thi đầu vào
    </h2>
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {testSteps.map((st, i) => {
        const Icon = st.icon;
        return (
          <motion.div
            key={st.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 bg-[#BCCE75] border-4 border-[#0f0e0e] rounded-2xl flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <span className="font-display font-black text-3xl text-[#0f0e0e]/30">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-display font-black uppercase tracking-tight leading-tight">
              {st.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-gray-700">{st.body}</p>
          </motion.div>
        );
      })}
    </div>
    <div className="mt-8 text-center">
      <Link
        href={PLATFORM_AUTH_URL}
        className="group relative inline-block"
      >
        <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
        <div className="relative flex items-center justify-center gap-2 bg-white border-4 border-[#0f0e0e] px-6 py-3 rounded-2xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
          <UserPlus className="w-5 h-5" />
          Tạo tài khoản
        </div>
      </Link>
    </div>
  </section>
);

const FinalCta = () => (
  <section className="pb-28 px-6">
    <div className="max-w-4xl mx-auto bg-[#DBE8FB] border-4 border-[#0f0e0e] rounded-[3rem] brutal-shadow-lg p-12 md:p-16 text-center">
      <GraduationCap className="w-12 h-12 mx-auto" />
      <h2 className="mt-4 text-4xl md:text-5xl font-display font-black uppercase tracking-tight leading-[0.95]">
        Giữ chỗ lớp tháng 3
      </h2>
      <p className="mt-5 text-lg font-medium text-[#0f0e0e]/80 max-w-xl mx-auto">
        Điền đơn đăng ký giữ chỗ, hoặc nhắn trực tiếp Mạnh Đức để được tư vấn.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link href={REGISTER_URL} className="group relative w-full sm:w-auto">
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] border-4 border-[#0f0e0e] px-8 py-5 rounded-2xl text-xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
            <CheckCircle2 className="w-6 h-6" />
            Đăng ký giữ chỗ
          </div>
        </Link>
        <Link
          href={TEACHER_FB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-full sm:w-auto"
        >
          <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
          <div className="relative flex items-center justify-center bg-white border-4 border-[#0f0e0e] px-8 py-5 rounded-2xl text-xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
            Nhắn Mạnh Đức
          </div>
        </Link>
      </div>
    </div>
  </section>
);

export default function MarchFoundationClass() {
  return (
    <div
      lang="vi"
      className="min-h-screen bg-[#f4efe6] selection:bg-[#BCCE75] selection:text-[#0f0e0e] overflow-x-hidden"
    >
      <SiteNav />
      <main>
        <Hero />
        <Timeline />
        <Requirements />
        <HowToTest />
        <TeacherSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
