'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('zh-CN', { hour12: false }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      clearInterval(interval)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinks = [
    { href: '/', label: '首页', icon: '⌂' },
    { href: '/posts', label: '文章', icon: '◈' },
    { href: '/about', label: '关于', icon: '◉' },
  ]

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-cyber-dark/95 backdrop-blur-md border-b border-cyber-cyan/30' 
          : 'bg-cyber-dark border-b border-cyber-cyan/20'
      }`}
    >
      {/* 顶部装饰线 */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-50" />
      
      <nav className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo - 终端风格 */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-cyber-dark border-2 border-cyber-cyan flex items-center justify-center 
                            group-hover:shadow-neon-cyan transition-all duration-300">
                <span className="text-cyber-cyan font-mono font-bold text-lg text-glow-cyan">M</span>
              </div>
              {/* 角落装饰 */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-cyber-magenta" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-cyber-magenta" />
            </div>
            <div className="flex flex-col">
              <span className="text-cyber-cyan font-mono font-bold text-lg tracking-wider text-glow-cyan">
                MODERN_BLOG
              </span>
              <span className="text-cyber-green text-xs font-mono opacity-70">
                {'<'}developer/{'>'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - 终端风格 */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative px-4 py-2 font-mono text-sm transition-all duration-300"
              >
                <span className="text-cyber-gray group-hover:text-cyber-cyan transition-colors duration-300">
                  <span className="text-cyber-magenta mr-1 opacity-50">[{index + 1}]</span>
                  <span className="mr-1">{link.icon}</span>
                  {link.label}
                </span>
                {/* Hover 下划线效果 */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-cyan group-hover:w-full transition-all duration-300" />
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-cyber-magenta group-hover:w-full transition-all duration-300 delay-75" />
              </Link>
            ))}
            
            {/* 时间显示 */}
            <div className="ml-4 pl-4 border-l border-cyber-cyan/30">
              <div className="font-mono text-xs text-cyber-green">
                <span className="opacity-50">SYS_TIME:</span>{' '}
                <span className="text-glow-green">{currentTime}</span>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 border border-cyber-cyan/50 hover:border-cyber-cyan hover:shadow-neon-cyan 
                     transition-all duration-300 group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1.5">
              <span className={`w-5 h-0.5 bg-cyber-cyan transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-cyber-cyan transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-cyber-cyan transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 border-t border-cyber-cyan/20">
            {/* 终端窗口头部 */}
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">menu.sh</span>
            </div>
            
            <div className="flex flex-col space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center px-4 py-3 font-mono text-sm border border-transparent 
                           hover:border-cyber-cyan/50 hover:bg-cyber-cyan/5 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="text-cyber-magenta mr-3 opacity-50">[{index + 1}]</span>
                  <span className="text-cyber-cyan mr-2">{link.icon}</span>
                  <span className="text-cyber-gray hover:text-cyber-cyan transition-colors">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
            
            {/* 移动端时间 */}
            <div className="mt-4 px-4 pt-4 border-t border-cyber-cyan/20">
              <div className="font-mono text-xs text-cyber-green">
                <span className="opacity-50">SYS_TIME:</span>{' '}
                <span className="text-glow-green">{currentTime}</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
