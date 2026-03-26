import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-cyber-darker border-t border-cyber-cyan/20 relative overflow-hidden">
      {/* 顶部装饰线 */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-cyber-magenta to-transparent opacity-50" />
      
      {/* 背景网格效果 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 247, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 247, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }} />
      </div>

      <div className="container-custom py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & ASCII Art */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-cyber-dark border-2 border-cyber-cyan flex items-center justify-center">
                  <span className="text-cyber-cyan font-mono font-bold text-lg text-glow-cyan">M</span>
                </div>
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-cyber-magenta" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-cyber-magenta" />
              </div>
              <span className="text-cyber-cyan font-mono font-bold text-lg tracking-wider text-glow-cyan">
                MODERN_BLOG
              </span>
            </div>
            
            {/* ASCII Art 装饰 */}
            <pre className="text-xs font-mono text-cyber-cyan/30 leading-tight mb-4 hidden sm:block">
{`    ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
    █  CYBER  BLOG  █
    ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀
    ╔═══════════════╗
    ║  < CODE />     ║
    ╚═══════════════╝`}
            </pre>
            
            <p className="text-cyber-gray/70 text-sm font-mono leading-relaxed">
              {'//'} 分享技术、记录生活、探索未知
              <br />
              {'//'} 一个专注于技术与创意的个人博客
            </p>
          </div>

          {/* Quick Links - 终端风格 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">links.sh</span>
            </div>
            
            <h3 className="text-cyber-cyan font-mono font-bold mb-4 text-glow-cyan">
              {'>'} QUICK_LINKS
            </h3>
            <ul className="space-y-2 font-mono text-sm">
              {[
                { href: '/', label: '首页' },
                { href: '/posts', label: '文章列表' },
                { href: '/about', label: '关于我' },
              ].map((link, index) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="flex items-center text-cyber-gray hover:text-cyber-cyan transition-colors group"
                  >
                    <span className="text-cyber-magenta mr-2 opacity-50">[{index + 1}]</span>
                    <span className="group-hover:text-glow-cyan transition-all">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links - 终端风格 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">social.sh</span>
            </div>
            
            <h3 className="text-cyber-cyan font-mono font-bold mb-4 text-glow-cyan">
              {'>'} CONNECT
            </h3>
            <div className="flex flex-wrap gap-3">
              {[
                { 
                  href: 'https://github.com', 
                  label: 'GitHub',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  )
                },
                { 
                  href: 'https://twitter.com', 
                  label: 'Twitter',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  )
                },
                { 
                  href: 'mailto:your-email@example.com', 
                  label: 'Email',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )
                },
              ].map((social, index) => (
                <a
                  key={social.href}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="w-12 h-12 bg-cyber-dark border border-cyber-cyan/30 flex items-center justify-center 
                           hover:border-cyber-cyan hover:shadow-neon-cyan transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <span className="text-cyber-gray group-hover:text-cyber-cyan transition-colors">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 底部版权信息 - 终端风格 */}
        <div className="mt-12 pt-8 border-t border-cyber-cyan/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-sm">
            <div className="text-cyber-gray/50">
              <span className="text-cyber-green">{'>'}</span> SYSTEM_STATUS: {' '}
              <span className="text-cyber-green text-glow-green">ONLINE</span>
            </div>
            
            <div className="text-cyber-gray/50 text-center">
              <span className="text-cyber-magenta">©</span> {currentYear} MODERN_BLOG
              <span className="mx-2 text-cyber-cyan/30">|</span>
              ALL_RIGHTS_RESERVED
            </div>
            
            <div className="text-cyber-gray/50">
              <span className="text-cyber-cyan">{'<'}</span>
              <span className="text-cyber-gray/70">BUILT_WITH_NEXT.JS</span>
              <span className="text-cyber-cyan">{'/>'}</span>
            </div>
          </div>
          
          {/* 底部装饰 */}
          <div className="mt-6 text-center">
            <pre className="text-xs font-mono text-cyber-cyan/20 inline-block">
              {'[==================== 100% ====================]'}
            </pre>
          </div>
        </div>
      </div>
    </footer>
  )
}
