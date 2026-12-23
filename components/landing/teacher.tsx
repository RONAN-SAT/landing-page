import Image from "next/image";

// Shared teacher data used by the class-page TeacherSection and the full
// profile page at /giao-vien/tran-vu-manh-duc.
export const TEACHER_PROFILE_URL = "/giao-vien/tran-vu-manh-duc";
export const TEACHER_ASSETS = "/teachers/tran-vu-manh-duc";
export const SAT_REPORT_SRC = `${TEACHER_ASSETS}/sat-score-report.jpg`;
export const VINUNI_LETTER_SRC = `${TEACHER_ASSETS}/vinuni-scholarship.png`;

export const affiliations = [
  {
    name: "Qualcomm",
    logo: `${TEACHER_ASSETS}/qualcomm.svg`,
    width: 784,
    height: 144,
    logoClassName: "h-8",
    body: "Nghiên cứu lượng tử hoá (quantisation), đưa mô hình ngôn ngữ lớn (LLM) chạy được trên các thiết bị cấu hình yếu.",
  },
  {
    name: "Stanford University",
    logo: `${TEACHER_ASSETS}/stanford.png`,
    width: 706,
    height: 200,
    logoClassName: "h-12",
    body: "Làm việc về đo lường hành vi (psychometrics) trong các kỳ thi chuẩn hoá và phương pháp đánh giá.",
  },
  {
    name: "HUST ML Lab",
    logo: `${TEACHER_ASSETS}/hust.svg`,
    width: 507,
    height: 100,
    logoClassName: "h-8",
    body: "Nghiên cứu tại ML Lab, Đại học Bách khoa Hà Nội dưới PGS. TS Thân Quang Khoát.",
  },
] as const;

export const AffiliationLogos = ({ className = "" }: { className?: string }) => (
  <ul className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${className}`}>
    {affiliations.map((a) => (
      <li
        key={a.name}
        className="h-16 px-2 flex items-center justify-center"
      >
        <Image
          src={a.logo}
          alt={`Logo ${a.name}`}
          width={a.width}
          height={a.height}
          className={`${a.logoClassName} w-auto max-w-full object-contain`}
        />
      </li>
    ))}
  </ul>
);
