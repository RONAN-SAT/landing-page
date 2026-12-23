import type { Metadata } from "next";
import TeacherProfile from "@/components/landing/TeacherProfile";

const PAGE_URL = "https://ronansat.com/giao-vien/tran-vu-manh-duc";
const TITLE = "Trần Vũ Mạnh Đức | Giáo viên Ronan SAT";
const DESCRIPTION =
  "Trần Vũ Mạnh Đức: tự học SAT trong 2 tháng đạt 1590 (800 Toán, 790 Đọc và Viết). Sinh viên Khoa học Dữ liệu, Đại học Bách khoa Hà Nội (HUST). Làm việc và nghiên cứu khoa học dữ liệu cùng Qualcomm (lượng tử hoá, LLM trên thiết bị yếu), Stanford (đo lường tâm lý trong kỳ thi chuẩn hoá) và HUST ML Lab. Founder, Admin Ronan SAT từ 2022.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Trần Vũ Mạnh Đức",
    "giáo viên SAT",
    "1590 SAT",
    "Ronan SAT",
    "luyện thi SAT Đà Nẵng",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "vi_VN",
    url: PAGE_URL,
    siteName: "Ronan SAT",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Trần Vũ Mạnh Đức",
  url: PAGE_URL,
  description: DESCRIPTION,
  jobTitle: "Founder, Admin Ronan SAT",
  worksFor: { "@type": "EducationalOrganization", name: "Ronan SAT", url: "https://ronansat.com" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Hanoi University of Science and Technology" },
  sameAs: ["https://www.facebook.com/TVMDrh"],
};

export default function TeacherProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TeacherProfile />
    </>
  );
}
