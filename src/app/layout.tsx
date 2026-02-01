import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '直男行為研究 | SelfKit',
  description: '解讀直男語言，翻譯成人話',
  openGraph: {
    title: '直男行為研究',
    description: '解讀直男語言，翻譯成人話',
    siteName: 'SelfKit',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
