import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "晴岚宠物洗护 | 专业猫狗洗护店",
  description:
    "晴岚宠物洗护提供猫狗洗澡、精修造型、SPA 护理、皮毛养护和上门接送服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
