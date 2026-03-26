import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '关于我',
  description: '了解更多关于我的信息',
}

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-20 animate-fade-in relative">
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
        <div className="max-w-4xl mx-auto">
          {/* Hero Section - 终端风格 */}
          <div className="text-center mb-16">
            {/* 头像 */}
            <div className="relative inline-block mb-8">
              <div className="w-32 h-32 bg-cyber-dark border-2 border-cyber-cyan flex items-center justify-center relative">
                <span className="text-cyber-cyan text-5xl font-mono font-bold text-glow-cyan">M</span>
                {/* 角落装饰 */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-cyber-magenta" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-magenta" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyber-magenta" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-cyber-magenta" />
              </div>
              {/* 状态指示器 */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-cyber-green rounded-full border-2 border-cyber-dark flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
              {'>'} HELLO_WORLD
            </h1>
            <p className="text-xl text-cyber-magenta font-mono">
              <span className="text-cyber-green mr-2">{'//'}</span>
              一名热爱技术的开发者
            </p>
          </div>

          {/* Bio Section - 终端窗口 */}
          <div className="card-cyber p-8 md:p-12 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">about.sh</span>
            </div>
            
            <h2 className="text-2xl font-mono font-bold text-cyber-cyan mb-6 text-glow-cyan">
              {'>'} ABOUT_ME
            </h2>
            <div className="prose-custom space-y-4">
              <p className="text-cyber-gray/80 leading-relaxed">
                <span className="text-cyber-green">{'>'}</span> 欢迎来到我的博客！我是一名全栈开发者，热衷于探索新技术并将其应用于实际项目中。
                在这里，我会分享我的技术见解、项目经验以及生活中的点滴感悟。
              </p>
              <p className="text-cyber-gray/80 leading-relaxed">
                <span className="text-cyber-green">{'>'}</span> 我相信技术可以改变世界，而分享知识则能让这种改变更加深远。
                希望我的文章能够对你有所帮助，也欢迎与我交流讨论。
              </p>
              <p className="text-cyber-gray/80 leading-relaxed">
                <span className="text-cyber-green">{'>'}</span> 当我不在写代码的时候，我喜欢阅读、旅行和摄影。
                这些爱好让我保持对生活的热爱，也为我的创作提供了源源不断的灵感。
              </p>
            </div>
          </div>

          {/* Skills Section - 终端窗口 */}
          <div className="card-cyber p-8 md:p-12 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">skills.sh</span>
            </div>
            
            <h2 className="text-2xl font-mono font-bold text-cyber-cyan mb-6 text-glow-cyan">
              {'>'} TECH_STACK
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'React', level: 90, color: 'cyan' },
                { name: 'Next.js', level: 85, color: 'cyan' },
                { name: 'TypeScript', level: 88, color: 'cyan' },
                { name: 'Node.js', level: 82, color: 'magenta' },
                { name: 'Python', level: 75, color: 'magenta' },
                { name: 'PostgreSQL', level: 78, color: 'green' },
              ].map((skill) => (
                <div key={skill.name} className="bg-cyber-dark p-4 border border-cyber-cyan/20 hover:border-cyber-cyan/50 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-medium text-cyber-gray">{skill.name}</span>
                    <span className="text-sm font-mono text-cyber-green">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-cyber-darker h-2 overflow-hidden">
                    <div
                      className={`h-2 transition-all duration-1000 ${
                        skill.color === 'cyan' ? 'bg-cyber-cyan' :
                        skill.color === 'magenta' ? 'bg-cyber-magenta' :
                        'bg-cyber-green'
                      }`}
                      style={{ 
                        width: `${skill.level}%`,
                        boxShadow: skill.color === 'cyan' ? '0 0 10px rgba(0, 255, 247, 0.5)' :
                                   skill.color === 'magenta' ? '0 0 10px rgba(255, 0, 255, 0.5)' :
                                   '0 0 10px rgba(0, 255, 65, 0.5)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Section - 终端窗口 */}
          <div className="card-cyber p-8 md:p-12 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">timeline.sh</span>
            </div>
            
            <h2 className="text-2xl font-mono font-bold text-cyber-cyan mb-6 text-glow-cyan">
              {'>'} EXPERIENCE
            </h2>
            <div className="space-y-8">
              {[
                {
                  year: '2023',
                  title: '高级前端工程师',
                  company: '某科技公司',
                  description: '负责核心产品的前端架构设计和团队技术指导',
                },
                {
                  year: '2021',
                  title: '全栈开发工程师',
                  company: '某创业公司',
                  description: '从零到一搭建公司核心业务系统',
                },
                {
                  year: '2019',
                  title: '前端开发工程师',
                  company: '某互联网公司',
                  description: '参与多个大型项目的前端开发工作',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 bg-cyber-dark border-2 border-cyber-cyan flex items-center justify-center 
                                  text-cyber-cyan font-mono font-bold group-hover:shadow-neon-cyan transition-all duration-300">
                      {item.year.slice(2)}
                    </div>
                    {index < 2 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-cyber-cyan/50 to-transparent mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-lg font-mono font-bold text-cyber-gray group-hover:text-cyber-cyan transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-cyber-magenta font-mono text-sm mb-2">{item.company}</p>
                    <p className="text-cyber-gray/70 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section - 终端窗口 */}
          <div className="relative overflow-hidden">
            {/* 背景效果 */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan/5 via-cyber-magenta/5 to-cyber-cyan/5" />
            
            <div className="card-cyber p-8 md:p-12 relative">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-cyber-gray/50">contact.sh</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
                {'>'} CONTACT_ME
              </h2>
              <p className="text-cyber-gray/70 mb-8 font-mono max-w-2xl">
                {'//'} 如果你有任何问题、建议或者想要合作，欢迎随时联系我
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:your-email@example.com"
                  className="btn-neon"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="mr-2">{'['}</span>
                  发送邮件
                  <span className="ml-2">{']'}</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magenta"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="mr-2">{'['}</span>
                  GitHub
                  <span className="ml-2">{']'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
