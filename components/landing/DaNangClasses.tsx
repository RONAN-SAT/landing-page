"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import SiteNav from "@/components/landing/SiteNav";
import SiteFooter from "@/components/landing/SiteFooter";
import AnnouncementBanner from "@/components/landing/AnnouncementBanner";
import { FacebookIcon } from "@/components/landing/icons";
import { SEATS_TOTAL, SEATS_TAKEN, SEATS_DROPPED } from "@/lib/seats";
import {
  HeroStickers,
  StickerCredits,
  StickerSetProvider,
  StickerSlot,
} from "@/components/stickers/Sticker";
import { daNangStickers } from "@/components/stickers/sets";
import {
  AffiliationLogos,
  SAT_REPORT_SRC,
  TEACHER_PROFILE_URL,
  VINUNI_LETTER_SRC,
} from "@/components/landing/teacher";
import {
  Target,
  Plane,
  Clock,
  LineChart,
  GraduationCap,
  Award,
  FileText,
  Database,
  UserCheck,
  BadgeCheck,
  MapPin,
  Layers,
  TrendingUp,
  Trophy,
  Sparkles,
  Wallet,
  CalendarClock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

// Registration form link — update when the form is ready.
export const REGISTER_URL =
  "https://learn.ronansat.com/forms/frm_2cb1a99f4680420f83fb2862cdc34031";
export const TEACHER_FB_URL = "https://www.facebook.com/TVMDrh";

// This component is shared (near-symlinked) between two classes that run as
// the same cohort and only differ in name/emphasis:
//   - "da-nang": emphasises being a Đà Nẵng-local, in-person-quality class.
//   - "foundation": emphasises being a comprehensive, from-the-ground-up class.
// Keep both variants' copy here so the two pages stay structurally identical
// and only diverge in the strings below.
export type ClassVariant = "da-nang" | "foundation";

const copy = {
  "da-nang": {
    heroBadge: "Luyện thi SAT chuyên sâu · Đà Nẵng",
    heroBadgeIcon: MapPin,
    heroTitleLine1: "SAT chuẩn quốc tế,",
    heroTitleLine2: "ngay tại",
    heroHighlight: "Đà Nẵng.",
    whyNowIntro:
      "SAT không còn là chuyện riêng của Hà Nội hay TP. Hồ Chí Minh. Đây là thời điểm để học sinh Đà Nẵng vượt lên.",
    localBadge: "Tự hào Đà Nẵng",
    localBadgeIcon: MapPin,
    localTitle: (
      <>
        Lớp SAT chuyên sâu mà con{" "}
        <span className="text-[#BCCE75]">xứng đáng có</span> — không cần rời
        thành phố.
      </>
    ),
    localBody:
      "Ronan SAT xây dựng lớp học với một mục tiêu rõ ràng: đưa chất lượng luyện SAT ngang tầm các trung tâm lớn nhất cả nước về với học sinh Đà Nẵng.",
    tuitionIntro:
      "Chất lượng cao không có nghĩa là đắt đỏ. Ronan SAT giữ học phí hợp lý để nhiều gia đình Đà Nẵng tiếp cận được lớp SAT chuyên sâu.",
  },
  foundation: {
    heroBadge: "Luyện thi SAT toàn diện · Từ nền tảng",
    heroBadgeIcon: Layers,
    heroTitleLine1: "SAT chuẩn quốc tế,",
    heroTitleLine2: "xây từ",
    heroHighlight: "nền tảng.",
    whyNowIntro:
      "SAT không đòi hỏi bạn phải giỏi sẵn. Đây là thời điểm để bắt đầu đúng cách, từ những nền tảng vững chắc nhất.",
    localBadge: "Học toàn diện",
    localBadgeIcon: Layers,
    localTitle: (
      <>
        Lớp SAT toàn diện mà con{" "}
        <span className="text-[#BCCE75]">xứng đáng có</span> — bắt đầu từ nền
        tảng, đi đến điểm cao.
      </>
    ),
    localBody:
      "Ronan SAT xây dựng lớp học với một mục tiêu rõ ràng: củng cố toàn diện từ nền tảng — ngữ pháp, đọc hiểu, toán cơ bản — trước khi tăng tốc lên các kỹ năng nâng cao.",
    tuitionIntro:
      "Chất lượng cao không có nghĩa là đắt đỏ. Ronan SAT giữ học phí hợp lý để nhiều gia đình tiếp cận được lớp SAT toàn diện, xây dựng từ nền tảng.",
  },
} as const;

const NEW_CLASS_URL = "/classes/foundation-thang-3";

const DaNangHero = ({ variant }: { variant: ClassVariant }) => {
  const c = copy[variant];
  const BadgeIcon = c.heroBadgeIcon;
  return (
    <section className="relative pt-36 pb-20 px-6 overflow-hidden">
      {variant === "da-nang" ? (
        <HeroStickers />
      ) : (
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 right-10 md:right-24 w-28 h-28 bg-[#DBE8FB] rounded-3xl border-4 border-[#0f0e0e] brutal-shadow mix-blend-multiply flex items-center justify-center -z-10"
        >
          <GraduationCap className="w-12 h-12 text-[#0f0e0e]" />
        </motion.div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="mb-8">
          <Link
            href={NEW_CLASS_URL}
            className="group inline-flex items-center gap-2 bg-white border-2 border-[#0f0e0e] rounded-full pl-1.5 pr-4 py-1.5 brutal-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="bg-[#FBDAE3] border-2 border-[#0f0e0e] rounded-full px-2.5 py-0.5 text-xs font-black uppercase tracking-wider">
              Mới
            </span>
            <span className="text-sm font-bold">
              Đăng ký giữ chỗ lớp tháng 3
            </span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#BCCE75] border-2 border-[#0f0e0e] px-4 py-2 rounded-full mb-8 brutal-shadow-sm rotate-[-2deg]"
        >
          <BadgeIcon className="w-4 h-4" />
          <span className="font-bold text-sm uppercase tracking-wider">
            {c.heroBadge}
          </span>
        </motion.div>

        <h1 className="text-[2.75rem] md:text-[5rem] leading-[0.98] font-display font-black tracking-tighter text-balance">
          {c.heroTitleLine1}
          <br />
          {c.heroTitleLine2}{" "}
          <span className="relative inline-block mt-3">
            <span className="relative z-10 bg-[#FBDAE3] text-[#0f0e0e] px-6 py-2 border-4 border-[#0f0e0e] rounded-2xl brutal-shadow-lg inline-block transform -rotate-2">
              {c.heroHighlight}
            </span>
          </span>
        </h1>

        <p className="mt-10 text-xl md:text-2xl max-w-2xl mx-auto font-medium text-[#0f0e0e]/80 text-balance">
          Lộ trình cá nhân hoá giúp bạn đạt điểm cao để xét tuyển đại học top
          đầu và săn học bổng du học.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={NEW_CLASS_URL} className="group relative w-full sm:w-auto">
            <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
            <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] border-4 border-[#0f0e0e] px-8 py-5 rounded-2xl text-xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
              <CheckCircle2 className="w-6 h-6" />
              Đăng ký giữ chỗ
            </div>
          </Link>
          <Link href="#how" className="group relative w-full sm:w-auto">
            <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
            <div className="relative flex items-center justify-center bg-white border-4 border-[#0f0e0e] px-8 py-5 rounded-2xl text-xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
              Cách hoạt động
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

const stats = [
  { value: "1590", label: "Điểm SAT của giáo viên" },
  { value: "17000+", label: "Câu hỏi trong ngân hàng đề" },
  { value: `${SEATS_TAKEN}/${SEATS_TOTAL}`, label: "Sĩ số lớp hiện tại" },
];

const StatsBand = () => {
  return (
    <section className="px-6 -mt-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-6 text-center"
          >
            <div className="font-display font-black text-4xl md:text-5xl tracking-tight">
              {s.value}
            </div>
            <div className="mt-1 font-bold text-sm uppercase tracking-wide text-[#0f0e0e]/70">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyNowSection = ({ variant }: { variant: ClassVariant }) => {
  const c = copy[variant];
  const points = [
    {
      icon: TrendingUp,
      title: "SAT đang bùng nổ",
      body: "Số thí sinh SAT tại Việt Nam tăng mạnh từng năm. Các gia đình bắt đầu sớm chính là những người dẫn đầu.",
    },
    {
      icon: Target,
      title: "Ít cạnh tranh hơn",
      body: "Trong khi hầu hết học sinh chen nhau ở kỳ thi tốt nghiệp THPT, học sinh có SAT vào đại học top đầu qua diện xét tuyển chứng chỉ quốc tế.",
    },
    {
      icon: Sparkles,
      title: "Một kỳ thi, hai cánh cửa",
      body: "Một điểm SAT cao mở cả cánh cửa đại học hàng đầu trong nước lẫn học bổng du học. Dù con chọn hướng nào, công sức đều không lãng phí.",
    },
  ];
  return (
    <section className="relative py-24 px-6 max-w-7xl mx-auto">
      <StickerSlot name="whyNow" />
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight text-balance mb-6">
        Tại sao là{" "}
        <span
          className="text-[#FBDAE3] text-outline"
          style={{ WebkitTextStroke: "2px #0f0e0e" }}
        >
          SAT, ngay bây giờ.
        </span>
      </h2>
      <p className="text-lg md:text-xl font-medium text-[#0f0e0e]/70 max-w-2xl mb-16">
        {c.whyNowIntro}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8 flex flex-col"
          >
            <div className="border-2 border-[#0f0e0e] bg-[#BCCE75] p-3 rounded-full inline-flex brutal-shadow-sm mb-6 w-fit">
              <p.icon className="w-6 h-6 text-[#0f0e0e]" />
            </div>
            <h3 className="text-2xl font-display font-black uppercase tracking-tight">
              {p.title}
            </h3>
            <p className="mt-4 text-base font-medium text-gray-700">{p.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const goals = [
  {
    icon: Target,
    color: "#FBE1D3",
    title: "Xét tuyển đại học",
    body: "Điểm SAT cao mở cửa các chương trình tiên tiến, liên kết quốc tế và xét tuyển kết hợp tại các trường đại học hàng đầu trong nước.",
  },
  {
    icon: Plane,
    color: "#DBE8FB",
    title: "Du học & học bổng",
    body: "Hồ sơ SAT mạnh là điểm cộng lớn khi nộp đơn vào các trường ở Mỹ và quốc tế, đồng thời tăng cơ hội nhận học bổng giá trị.",
  },
];

const GoalsSection = () => {
  return (
    <section className="relative pt-12 pb-12 px-6 max-w-7xl mx-auto">
      <StickerSlot name="goals" />
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight text-balance mb-12">
        Học SAT để{" "}
        <span
          className="text-[#DBE8FB] text-outline"
          style={{ WebkitTextStroke: "2px #0f0e0e" }}
        >
          đi xa hơn.
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8 flex flex-col"
          >
            <div
              className="border-2 border-[#0f0e0e] p-3 rounded-full inline-flex brutal-shadow-sm mb-6 w-fit"
              style={{ backgroundColor: g.color }}
            >
              <g.icon className="w-6 h-6 text-[#0f0e0e]" />
            </div>
            <h3 className="text-2xl font-display font-black uppercase tracking-tight">
              {g.title}
            </h3>
            <p className="mt-4 text-base font-medium text-gray-700">{g.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const scoreLadder = [
  {
    range: "1200+",
    color: "#DBE8FB",
    title: "Mở cửa đại học",
    body: "Đủ điều kiện xét tuyển vào phần lớn các trường đại học nhận chứng chỉ SAT tại Việt Nam.",
  },
  {
    range: "1300–1400+",
    color: "#FBDAE3",
    title: "Trường top & học bổng",
    body: "Cạnh tranh ở nhóm trường top như Ngoại Thương, Y Dược, đồng thời đủ sức săn học bổng du học.",
  },
  {
    range: "1500+",
    color: "#BCCE75",
    title: "Xa hơn nữa",
    body: "Mức điểm hướng tới các trường hàng đầu thế giới và những suất học bổng giá trị lớn.",
  },
];

const ScoreLadderSection = () => {
  return (
    <section className="relative py-16 px-6 max-w-7xl mx-auto">
      <StickerSlot name="scoreLadder" />
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight text-balance mb-6">
        Con bạn đang{" "}
        <span
          className="text-[#FBE1D3] text-outline"
          style={{ WebkitTextStroke: "2px #0f0e0e" }}
        >
          ở đâu?
        </span>
      </h2>
      <p className="text-lg md:text-xl font-medium text-[#0f0e0e]/70 max-w-2xl mb-16">
        SAT chấm theo thang 1600. Mỗi mốc điểm mở ra một nhóm cơ hội khác nhau.
        Đây là bản đồ để cả nhà cùng đặt mục tiêu.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scoreLadder.map((s, i) => (
          <motion.div
            key={s.range}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8 flex flex-col"
            style={{ backgroundColor: s.color }}
          >
            <span className="font-display font-black text-5xl tracking-tighter text-[#0f0e0e]">
              {s.range}
            </span>
            <h3 className="mt-4 text-2xl font-display font-black uppercase tracking-tight text-[#0f0e0e]">
              {s.title}
            </h3>
            <p className="mt-3 text-base font-medium text-[#0f0e0e]/80">
              {s.body}
            </p>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 text-sm font-medium text-[#0f0e0e]/50 max-w-2xl">
        * Ngưỡng điểm mang tính tham khảo và thay đổi theo từng năm, từng
        trường. Lớp sẽ tư vấn mục tiêu cụ thể theo nguyện vọng của từng bạn.
      </p>
    </section>
  );
};

const LocalSection = ({ variant }: { variant: ClassVariant }) => {
  const c = copy[variant];
  const BadgeIcon = c.localBadgeIcon;
  return (
    <section className="relative py-12 px-6 max-w-5xl mx-auto">
      <StickerSlot name="local" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#0f0e0e] text-[#f4efe6] border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-14 relative overflow-hidden"
      >
        <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#BCCE75] rounded-full border-4 border-[#0f0e0e] mix-blend-overlay"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#BCCE75] text-[#0f0e0e] border-2 border-[#0f0e0e] px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider mb-6">
            <BadgeIcon className="w-4 h-4" />
            {c.localBadge}
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight leading-[1.05]">
            {c.localTitle}
          </h2>
          <p className="mt-6 text-lg md:text-xl font-medium text-gray-300 max-w-2xl">
            {c.localBody}
          </p>
        </div>
      </motion.div>
    </section>
  );
};

const features = [
  {
    icon: UserCheck,
    color: "#BCCE75",
    title: "Lộ trình cá nhân hoá",
    body: "Giảng dạy trên nền tảng Ronan SAT, lộ trình thiết kế riêng cho từng học viên. Theo sát, tốc độ vừa phải, không nhồi nhét.",
  },
  {
    icon: Clock,
    color: "#FBE1D3",
    title: "Thời lượng linh hoạt",
    body: "Học nhanh trong 5–8 tháng hoặc đồng hành dài hạn. Thời lượng thích ứng với năng lực và mục tiêu của từng bạn.",
  },
  {
    icon: LineChart,
    color: "#DBE8FB",
    title: "Báo cáo hàng tuần",
    body: "Báo cáo điểm số và quá trình học mỗi tuần. Cả phụ huynh và học sinh đều theo dõi được tiến độ một cách minh bạch.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-16 px-6 max-w-7xl mx-auto">
      <StickerSlot name="features" />
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight text-balance mb-16">
        Lớp học{" "}
        <span
          className="text-[#DBE8FB] text-outline"
          style={{ WebkitTextStroke: "2px #0f0e0e" }}
        >
          vận hành thế nào.
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8 flex flex-col"
          >
            <div
              className="border-2 border-[#0f0e0e] p-3 rounded-full inline-flex brutal-shadow-sm mb-6 w-fit"
              style={{ backgroundColor: f.color }}
            >
              <f.icon className="w-6 h-6 text-[#0f0e0e]" />
            </div>
            <h3 className="text-2xl font-display font-black uppercase tracking-tight">
              {f.title}
            </h3>
            <p className="mt-4 text-base font-medium text-gray-700">{f.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const TuitionSection = ({ variant }: { variant: ClassVariant }) => {
  const c = copy[variant];
  const points = [
    {
      icon: Wallet,
      title: "150.000đ / giờ",
      body: "Học phí vừa phải. Chất lượng giảng dạy chuẩn lớp chuyên sâu.",
    },
    {
      icon: CalendarClock,
      title: "5 giờ mỗi tuần",
      body: "Lịch học đều đặn 5 tiếng/tuần, đủ để giữ nhịp tiến bộ mà vẫn cân bằng với việc học trên trường.",
    },
  ];
  return (
    <section className="relative py-16 px-6 max-w-7xl mx-auto">
      <StickerSlot name="tuition" />
      <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight text-balance mb-6">
        Học phí{" "}
        <span
          className="text-[#FBE1D3] text-outline"
          style={{ WebkitTextStroke: "2px #0f0e0e" }}
        >
          vừa phải.
        </span>
      </h2>
      <p className="text-lg md:text-xl font-medium text-[#0f0e0e]/70 max-w-2xl mb-16">
        {c.tuitionIntro}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-8 flex flex-col"
          >
            <div className="border-2 border-[#0f0e0e] bg-[#BCCE75] p-3 rounded-full inline-flex brutal-shadow-sm mb-6 w-fit">
              <p.icon className="w-6 h-6 text-[#0f0e0e]" />
            </div>
            <h3 className="text-3xl font-display font-black uppercase tracking-tight">
              {p.title}
            </h3>
            <p className="mt-4 text-base font-medium text-gray-700">{p.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const RealExamSection = () => {
  const items = [
    {
      icon: Database,
      title: "10000+ câu hỏi",
      body: "Ngân hàng đề khổng lồ bám sát cấu trúc SAT thật, đủ để luyện từ nền tảng đến nâng cao.",
    },
    {
      icon: FileText,
      title: "Tài liệu độc quyền",
      body: "Bộ tài liệu và tính năng phân tích riêng dành cho lớp, không có ở bản thường.",
    },
    {
      icon: BadgeCheck,
      title: "Điểm thật, đề thật",
      body: "Làm bài trong điều kiện như thi thật và nhận điểm số chính xác để biết mình đang ở đâu.",
    },
  ];
  return (
    <section className="py-24 px-6 bg-[#0f0e0e] text-[#f4efe6]">
      <div className="relative max-w-7xl mx-auto">
        <StickerSlot name="realExam" />
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight mb-6">
          Ôn đề thật, <span className="text-[#BCCE75]">biết điểm thật.</span>
        </h2>
        <p className="text-lg md:text-xl font-medium text-gray-300 max-w-2xl mb-16">
          Nền tảng ôn thi hiện đại của Ronan SAT, kết hợp tài liệu và công cụ
          phân tích độc quyền dành riêng cho lớp học.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="border-4 border-[#f4efe6]/20 rounded-3xl p-8"
            >
              <div className="bg-[#BCCE75] text-[#0f0e0e] border-2 border-[#0f0e0e] p-3 rounded-full inline-flex mb-6 w-fit">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-base font-medium text-gray-300">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TeacherSection = () => {
  return (
    <section className="relative py-24 px-6 max-w-5xl mx-auto">
      <StickerSlot name="teacher" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-12"
      >
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="bg-[#FBDAE3] border-4 border-[#0f0e0e] rounded-3xl brutal-shadow w-24 h-24 flex items-center justify-center shrink-0">
            <GraduationCap className="w-12 h-12 text-[#0f0e0e]" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-[#BCCE75] border-2 border-[#0f0e0e] px-3 py-1 rounded-full brutal-shadow-sm font-bold text-xs uppercase tracking-wider mb-4">
              <Award className="w-4 h-4" />
              Giáo viên đứng lớp
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight">
              Trần Vũ Mạnh Đức
            </h2>
            <p className="mt-3 text-xl font-bold text-[#0f0e0e]/80">
              Founder, Admin Ronan SAT
            </p>
            <p className="mt-4 text-base md:text-lg font-medium text-gray-700 max-w-xl">
              Tự học SAT trong 2 tháng, sau đó dạy lâu nay.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5">
              <div className="flex flex-col sm:flex-row items-start gap-5 bg-[#DBE8FB] border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-5">
                <Link
                  href={SAT_REPORT_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block shrink-0"
                >
                  <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
                  <Image
                    src={SAT_REPORT_SRC}
                    alt="Bảng điểm SAT 1590 của Trần Vũ Mạnh Đức (790 Đọc và Viết, 800 Toán)"
                    width={160}
                    height={207}
                    className="relative w-28 sm:w-32 h-auto border-4 border-[#0f0e0e] rounded-2xl object-cover bg-white transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1"
                  />
                </Link>
                <div>
                  <div className="inline-flex items-center gap-2 bg-white text-[#0f0e0e] border-2 border-[#0f0e0e] px-3 py-1 rounded-full brutal-shadow-sm font-bold text-xs uppercase tracking-wider">
                    <BadgeCheck className="w-4 h-4" />
                    Bảng điểm SAT
                  </div>
                  <h3 className="mt-3 text-2xl font-display font-black uppercase tracking-tight leading-tight">
                    1590 / 1600
                  </h3>
                  <p className="mt-2 text-sm md:text-base font-medium text-gray-700">
                    800 Toán, 790 Đọc và Viết, top 1% thí sinh (99th
                    percentile). Thi ngày 27/08/2022. Nhấn vào ảnh để xem bảng
                    điểm gốc.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-5 bg-[#f4efe6] border-4 border-[#0f0e0e] rounded-3xl brutal-shadow p-5">
                <Link
                  href={VINUNI_LETTER_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block shrink-0"
                >
                  <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
                  <Image
                    src={VINUNI_LETTER_SRC}
                    alt="Thư mời nhập học kèm học bổng 100% học phí VinUni của Trần Vũ Mạnh Đức"
                    width={160}
                    height={226}
                    className="relative w-28 sm:w-32 h-auto border-4 border-[#0f0e0e] rounded-2xl object-cover transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1"
                  />
                </Link>
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#FBE1D3] text-[#0f0e0e] border-2 border-[#0f0e0e] px-3 py-1 rounded-full brutal-shadow-sm font-bold text-xs uppercase tracking-wider">
                    <Trophy className="w-4 h-4" />
                    Học bổng
                  </div>
                  <h3 className="mt-3 text-2xl font-display font-black uppercase tracking-tight leading-tight">
                    Học bổng 100% học phí VinUni
                  </h3>
                  <p className="mt-2 text-sm md:text-base font-medium text-gray-700">
                    Trúng tuyển VinUni kèm học bổng tài năng 100% học phí năm
                    học 2023–2024. Nhấn vào ảnh để xem thư mời gốc.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <p className="font-bold text-sm uppercase tracking-wider text-[#0f0e0e]/70 mb-3">
                Làm việc và nghiên cứu cùng
              </p>
              <AffiliationLogos />
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href={TEACHER_PROFILE_URL} className="group relative inline-block">
                <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
                <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] text-[#0f0e0e] border-4 border-[#0f0e0e] px-6 py-3 rounded-2xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
                  Xem thêm về giáo viên
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            <Link
              href={TEACHER_FB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block"
            >
              <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
              <div className="relative flex items-center justify-center gap-2 bg-[#DBE8FB] text-[#0f0e0e] border-4 border-[#0f0e0e] px-6 py-3 rounded-2xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
                <FacebookIcon className="w-5 h-5" />
                Facebook giáo viên
              </div>
            </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const SeatsSection = () => {
  const takenPct = (SEATS_TAKEN / SEATS_TOTAL) * 100;
  const droppedPct = (SEATS_DROPPED / SEATS_TOTAL) * 100;
  return (
    <section className="relative pb-24 px-6 max-w-5xl mx-auto">
      <StickerSlot name="seats" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#BCCE75] border-4 border-[#0f0e0e] rounded-[2.5rem] brutal-shadow-lg p-8 md:p-12 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight">
          Sĩ số có hạn để theo sát
        </h2>
        <p className="mt-4 text-lg font-medium text-[#0f0e0e]/80 max-w-xl mx-auto">
          Mỗi lớp giới hạn {SEATS_TOTAL} học sinh để giáo viên kèm sát từng bạn.
          Lớp hiện có {SEATS_TAKEN} học viên và đã dừng nhận học sinh.
        </p>

        <div className="mt-10 max-w-md mx-auto">
          <div className="flex justify-between items-center mb-2 font-display font-black uppercase">
            <span className="text-2xl">
              {SEATS_TAKEN}/{SEATS_TOTAL} chỗ
            </span>
            <span className="text-sm bg-[#0f0e0e] text-white px-3 py-1 rounded-full">
              Dừng nhận học sinh
            </span>
          </div>
          <div className="h-6 flex bg-white border-4 border-[#0f0e0e] rounded-full overflow-hidden brutal-shadow-sm">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${takenPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="h-full bg-[#FBE1D3] border-r-4 border-[#0f0e0e]"
            />
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${droppedPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
              className="h-full bg-red-500"
            />
          </div>
          <div className="mt-3 flex justify-between text-sm font-bold">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FBE1D3] border-2 border-[#0f0e0e]" />
              {SEATS_TAKEN} đang học
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 border-2 border-[#0f0e0e]" />
              {SEATS_DROPPED} đã bị thôi học
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      n: "01",
      title: "Đăng ký",
      body: "Điền đơn đăng ký hoặc nhắn trực tiếp Mạnh Đức. Cho biết điểm mục tiêu, ngày thi và định hướng xét tuyển hay du học.",
    },
    {
      n: "02",
      title: "Xếp lộ trình",
      body: "Làm bài kiểm tra đầu vào trên nền tảng Ronan SAT để xác định trình độ và xây lộ trình cá nhân hoá.",
    },
    {
      n: "03",
      title: "Học & theo dõi",
      body: "Học theo lộ trình riêng, ôn đề thật, nhận báo cáo điểm số và tiến độ hàng tuần cùng phụ huynh.",
    },
  ];
  return (
    <section id="how" className="py-24 px-6 bg-[#0f0e0e] text-[#f4efe6]">
      <div className="relative max-w-7xl mx-auto">
        <StickerSlot name="howItWorks" />
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight mb-16">
          Cách <span className="text-[#BCCE75]">hoạt động.</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.n}
              className="border-4 border-[#f4efe6]/20 rounded-3xl p-8"
            >
              <span className="font-display font-black text-5xl text-[#BCCE75]">
                {s.n}
              </span>
              <h3 className="mt-4 text-2xl font-display font-black uppercase tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-base font-medium text-gray-300">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EnrollSection = () => {
  return (
    <section id="enroll" className="relative py-28 px-6">
      <StickerSlot name="enroll" />
      <div className="max-w-4xl mx-auto bg-[#DBE8FB] border-4 border-[#0f0e0e] rounded-[3rem] brutal-shadow-lg p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#BCCE75] rounded-full border-4 border-[#0f0e0e] mix-blend-overlay"></div>
        <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-[#FBDAE3] rotate-45 border-4 border-[#0f0e0e] mix-blend-overlay"></div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight leading-[0.95] text-[#0f0e0e]">
            Sẵn sàng{" "}
            <span
              className="text-[#BCCE75] text-outline"
              style={{ WebkitTextStroke: "2px #0f0e0e" }}
            >
              đăng ký?
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl font-medium text-[#0f0e0e]/80 max-w-xl mx-auto">
            Lớp hiện tại đã dừng nhận học sinh. Đăng ký giữ chỗ lớp tháng 3,
            hoặc nhắn trực tiếp Mạnh Đức để được tư vấn.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href={NEW_CLASS_URL}
              className="group relative w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-[#0f0e0e] rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
              <div className="relative flex items-center justify-center gap-2 bg-[#BCCE75] border-4 border-[#0f0e0e] px-10 py-6 rounded-2xl text-xl md:text-2xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
                <CheckCircle2 className="w-7 h-7" />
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
              <div className="relative flex items-center justify-center gap-2 bg-white border-4 border-[#0f0e0e] px-10 py-6 rounded-2xl text-xl md:text-2xl font-bold font-display uppercase tracking-wide transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1">
                <FacebookIcon className="w-7 h-7" />
                Nhắn tin
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function DaNangClasses({
  variant = "da-nang",
}: {
  variant?: ClassVariant;
}) {
  // Swap or drop this to change the stickers on every slot of the page.
  const stickers = variant === "da-nang" ? daNangStickers : undefined;
  return (
    <StickerSetProvider set={stickers}>
    <div
      lang="vi"
      className="relative min-h-screen bg-grid-fade [--grid-fade-start:650px] [--grid-fade-end:1350px] selection:bg-[#BCCE75] selection:text-[#0f0e0e] overflow-x-hidden"
    >
      <AnnouncementBanner
        href={NEW_CLASS_URL}
        icon={CalendarClock}
        callout="Đã bắt đầu nhận đăng ký giữ chỗ"
      />
      <SiteNav withBanner />
      {/* mt-10 clears the 40px announcement banner. */}
      <main className="relative mt-10">
        <DaNangHero variant={variant} />
        <StatsBand />
        <WhyNowSection variant={variant} />
        <GoalsSection />
        <ScoreLadderSection />
        <LocalSection variant={variant} />
        <FeaturesSection />
        <TuitionSection variant={variant} />
        <RealExamSection />
        <TeacherSection />
        <SeatsSection />
        <HowItWorks />
        <EnrollSection />
        {stickers && <StickerCredits set={stickers} />}
      </main>
      <SiteFooter />
    </div>
    </StickerSetProvider>
  );
}
