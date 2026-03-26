import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Modern Blog - 赛博朋克技术博客',
    template: '%s | Modern Blog',
  },
  description: '一个赛博朋克风格的个人技术博客，分享编程、技术和生活感悟',
  keywords: ['博客', '技术', '编程', 'Next.js', 'React', 'Web开发', '赛博朋克'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://your-domain.com',
    siteName: 'Modern Blog',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className="flex flex-col min-h-screen bg-cyber-dark text-cyber-gray">
        <Header />
        <main className="flex-grow relative">
          {/* 全局背景装饰 */}
          <div className="fixed inset-0 pointer-events-none opacity-30">
            <div className="absolute top-0 left-0 w-full h-full">
              {/* 动态光点 */}
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyber-cyan rounded-full animate-pulse" />
              <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyber-magenta rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-1/4 right-1/4 w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
