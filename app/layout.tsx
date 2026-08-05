import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("host") ?? "aarkissu.com";
  const protocol = host.includes("localhost") ? "http" : "https";

  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: "AARKISSU — A kiss to yourself",
    description: "给自己一个吻。柔软如吻，鲜明如你。女生设计感轻运动服，为行动而生，也为漂亮地生活。",
    openGraph: {
      title: "AARKISSU — A kiss to yourself",
      description: "给自己一个吻。柔软如吻，鲜明如你。",
      type: "website",
      locale: "zh_CN",
      alternateLocale: "en_US",
      images: [{ url: "/og.png", width: 1732, height: 907, alt: "AARKISSU — A kiss to yourself" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AARKISSU — A kiss to yourself",
      description: "Soft like a kiss. Bold like you.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
