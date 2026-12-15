import type { Metadata } from "next";
import type { ReactNode } from "react";
import { brand } from "../data/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: `${brand.name} | 스페셜티 커피`,
  description: brand.description,
  openGraph: { title: brand.name, description: brand.description, locale: "ko_KR", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}

