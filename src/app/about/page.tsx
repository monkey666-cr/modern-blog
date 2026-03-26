import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '关于我',
  description: '了解更多关于我的信息',
}

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-20 animate-fade-in">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-white text-5xl font-bold">M</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              你好，我是 Modern Blog
            </h1>
            <p className="text-xl text-gray-600">
              一名热爱技术的开发者
            </p>
          </div>

          {/* Bio Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">关于我</h2>
            <div className="prose-custom">
              <p className="text-gray-700 leading-relaxed mb-4">
                欢迎来到我的博客！我是一名全栈开发者，热衷于探索新技术并将其应用于实际项目中。
                在这里，我会分享我的技术见解、项目经验以及生活中的点滴感悟。
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                我相信技术可以改变世界，而分享知识则能让这种改变更加深远。
                希望我的文章能够对你有所帮助，也欢迎与我交流讨论。
              </p>
              <p className="text-gray-700 leading-relaxed">
                当我不在写代码的时候，我喜欢阅读、旅行和摄影。
                这些爱好让我保持对生活的热爱，也为我的创作提供了源源不断的灵感。
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">技术栈</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'React', level: 90 },
                { name: 'Next.js', level: 85 },
                { name: 'TypeScript', level: 88 },
                { name: 'Node.js', level: 82 },
                { name: 'Python', level: 75 },
                { name: 'PostgreSQL', level: 78 },
              ].map((skill) => (
                <div key={skill.name} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{skill.name}</span>
                    <span className="text-sm text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">经历</h2>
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
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
                      {item.year.slice(2)}
                    </div>
                    {index < 2 && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                    <p className="text-primary-600 font-medium mb-2">{item.company}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">联系我</h2>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              如果你有任何问题、建议或者想要合作，欢迎随时联系我
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:your-email@example.com"
                className="btn-primary bg-white text-primary-700 hover:bg-gray-100"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                发送邮件
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary border-white text-white hover:bg-primary-600"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
