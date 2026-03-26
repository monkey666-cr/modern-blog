import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 0, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative">
        <div className="max-w-2xl mx-auto text-center">
          {/* 终端窗口 */}
          <div className="inline-block w-full">
            <div className="flex items-center gap-2 px-4 py-2 bg-cyber-darker border border-cyber-magenta/30 rounded-t-lg">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">error_404.sh</span>
            </div>
            
            <div className="bg-cyber-darker border border-t-0 border-cyber-magenta/30 rounded-b-lg p-12">
              {/* 404 数字 - Glitch 效果 */}
              <div className="mb-8">
                <h1 
                  className="text-8xl md:text-9xl font-mono font-bold text-cyber-magenta glitch-text"
                  data-text="404"
                >
                  <span className="text-glow-magenta">404</span>
                </h1>
              </div>
              
              {/* 错误信息 */}
              <div className="mb-8">
                <h2 className="text-2xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
                  {'>'} PAGE_NOT_FOUND
                </h2>
                <p className="text-cyber-gray/70 font-mono text-sm">
                  {'//'} 你访问的页面不存在或已被删除
                </p>
              </div>
              
              {/* ASCII 艺术 */}
              <pre className="text-xs font-mono text-cyber-cyan/30 mb-8 inline-block">
{`    ╔═══════════════════════════╗
    ║   ERROR: FILE_NOT_FOUND   ║
    ║   STATUS: 404             ║
    ╚═══════════════════════════╝`}
              </pre>
              
              {/* 返回按钮 */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="btn-neon">
                  <span className="mr-2">{'[>'}</span>
                  返回首页
                  <span className="ml-2">{']'}</span>
                </Link>
                <Link href="/posts" className="btn-magenta">
                  <span className="mr-2">{'['}</span>
                  浏览文章
                  <span className="ml-2">{']'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
