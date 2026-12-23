import type { Metadata } from "next";
import MarchFoundationClass from "@/components/landing/MarchFoundationClass";

const PAGE_URL = "https://ronansat.com/classes/foundation-thang-3";
const TITLE = "Lớp tháng 3 Foundation & Đà Nẵng | Ronan SAT";
const DESCRIPTION =
  "Đăng ký giữ chỗ Lớp tháng 3 Foundation & Đà Nẵng với giáo viên Trần Vũ Mạnh Đức 1590 SAT. Thi đầu vào trên nền tảng Ronan SAT; miễn thi nếu có IELTS 7.0+ hoặc SAT 1300+.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: PAGE_URL,
    siteName: "Ronan SAT",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function MarchFoundationPage() {
  return <MarchFoundationClass />;
}
