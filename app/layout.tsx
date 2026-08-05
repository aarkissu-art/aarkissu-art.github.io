import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("host") ?? "aarkissu.com";
  const protocol = host.includes("localhost") ? "http" : "https";

  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: "AARKISSU — 悦己，自有姿态",
    description: "AARKISSU 女性轻运动时装。柔软如吻，鲜明如你。为行动而生，也为漂亮地生活。Founded by Emma.",
    openGraph: {
      title: "AARKISSU — 悦己，自有姿态",
      description: "女性轻运动时装，为行动而生，也为漂亮地生活。Founded by Emma.",
      type: "website",
      locale: "zh_CN",
      alternateLocale: "en_US",
      images: [{ url: "/og-v2.png", width: 1732, height: 907, alt: "AARKISSU — 悦己，自有姿态" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AARKISSU — A kiss to yourself",
      description: "Soft like a kiss. Bold like you.",
      images: ["/og-v2.png"],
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
