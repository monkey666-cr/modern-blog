import Link from 'next/link'
import { getLatestPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export default function Home() {
  const latestPosts = getLatestPosts(3)

  return (
    <div className="animate-fade-in">
      {/* Hero Section - 赛博朋克风格 */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* 背景效果 */}
        <div className="absolute inset-0 bg-cyber-dark">
          {/* 网格背景 */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 247, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 247, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
          
          {/* 渐变覆盖 */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-transparent to-cyber-dark" />
          
          {/* 光晕效果 */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-magenta/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* 终端窗口头部 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-t-lg mb-8">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">welcome.sh</span>
            </div>

            {/* 主标题 - Glitch 效果 */}
            <div className="mb-8">
              <h1 
                className="text-5xl md:text-7xl lg:text-8xl font-mono font-bold text-cyber-cyan mb-4 glitch-text"
                data-text="MODERN_BLOG"
              >
                <span className="text-glow-cyan">MODERN_BLOG</span>
              </h1>
              
              {/* 打字机效果副标题 */}
              <div className="h-8 flex items-center justify-center">
                <p className="text-lg md:text-xl text-cyber-magenta font-mono">
                  <span className="text-cyber-green mr-2">{'>'}</span>
                  <span className="typewriter inline-block">
                    分享技术 · 记录生活 · 探索未知
                  </span>
                </p>
              </div>
            </div>

            {/* 描述文字 */}
            <p className="text-cyber-gray/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              在这里，我分享编程技术、项目经验和生活感悟。
              <br />
              <span className="text-cyber-cyan">{'<'}</span>
              <span className="text-cyber-green">希望为你带来启发和帮助</span>
              <span className="text-cyber-cyan">{'/>'}</span>
            </p>

            {/* 按钮组 */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/posts" className="btn-neon group">
                <span className="mr-2">{'[>'}</span>
                浏览文章
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="ml-1">{']'}</span>
              </Link>
              <Link href="/about" className="btn-magenta">
                <span className="mr-2">{'['}</span>
                了解更多
                <span className="ml-2">{']'}</span>
              </Link>
            </div>

            {/* 装饰性代码块 */}
            <div className="mt-16 text-left inline-block">
              <pre className="text-xs font-mono text-cyber-gray/40 leading-relaxed">
{`┌─────────────────────────────────────┐
│ const developer = {                 │
│   name: "Modern Blog",              │
│   skills: ["Next.js", "React"],     │
│   passion: "Building cool stuff"    │
│ };                                  │
└─────────────────────────────────────┘`}
              </pre>
            </div>
          </div>
        </div>

        {/* 底部渐变 */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent" />
      </section>

      {/* Features Section - 终端风格 */}
      <section className="py-20 relative">
        <div className="container-custom">
          {/* Section 标题 */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
              {'>'} FEATURES
            </h2>
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '◈',
                title: '技术文章',
                desc: '深入浅出的技术教程，涵盖前端、后端、DevOps 等多个领域',
                color: 'cyan',
              },
              {
                icon: '◉',
                title: '项目经验',
                desc: '分享实际项目中的经验教训，帮助你避免踩坑',
                color: 'magenta',
              },
              {
                icon: '◇',
                title: '生活感悟',
                desc: '记录生活中的点滴，分享个人成长的心路历程',
                color: 'green',
              },
            ].map((feature, index) => (
              <div 
                key={index}
                className="card-cyber p-8 text-center group hover:scale-105 transition-transform duration-300"
              >
                {/* 图标 */}
                <div className={`text-5xl mb-6 ${
                  feature.color === 'cyan' ? 'text-cyber-cyan text-glow-cyan' :
                  feature.color === 'magenta' ? 'text-cyber-magenta text-glow-magenta' :
                  'text-cyber-green text-glow-green'
                }`}>
                  {feature.icon}
                </div>
                
                {/* 标题 */}
                <h3 className="text-xl font-mono font-bold text-cyber-gray mb-4 group-hover:text-cyber-cyan transition-colors">
                  <span className="text-cyber-magenta mr-2 opacity-50">[{index + 1}]</span>
                  {feature.title}
                </h3>
                
                {/* 描述 */}
                <p className="text-cyber-gray/70 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-20 bg-cyber-darker/50 relative">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(255, 0, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 0, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }} />
        </div>

        <div className="container-custom relative">
          {/* Section 标题 */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
              {'>'} LATEST_POSTS
            </h2>
            <p className="text-cyber-gray/70 font-mono">
              {'//'} 探索我最近发布的技术文章和思考
            </p>
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-cyber-magenta to-transparent mx-auto mt-4" />
          </div>

          {latestPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map((post) => (
                  <PostCard
                    key={post.slug}
                    slug={post.slug}
                    title={post.title}
                    date={post.date}
                    excerpt={post.excerpt}
                    tags={post.tags}
                    coverImage={post.coverImage}
                  />
                ))}
              </div>
              
              <div className="text-center mt-12">
                <Link href="/posts" className="btn-neon group">
                  <span className="mr-2">{'[>'}</span>
                  查看全部文章
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <span className="ml-1">{']'}</span>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-32 h-32 bg-cyber-dark border-2 border-cyber-cyan/30 flex items-center justify-center mx-auto mb-6">
                <svg className="w-16 h-16 text-cyber-cyan/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-mono font-bold text-cyber-gray mb-2">
                <span className="text-cyber-magenta mr-2">{'>'}</span>
                暂无文章
              </h3>
              <p className="text-cyber-gray/50 font-mono text-sm">
                {'//'} 文章正在准备中，敬请期待...
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        {/* 背景效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-dark via-cyber-gray-darker to-cyber-dark" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyber-cyan/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyber-magenta/5 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            {/* 终端窗口 */}
            <div className="inline-block w-full">
              <div className="flex items-center gap-2 px-4 py-2 bg-cyber-dark border border-cyber-cyan/30 rounded-t-lg">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-cyber-gray/50">contact.sh</span>
              </div>
              
              <div className="bg-cyber-darker border border-t-0 border-cyber-cyan/30 rounded-b-lg p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
                  {'>'} WANT_MORE?
                </h2>
                <p className="text-cyber-gray/70 mb-8 font-mono">
                  {'//'} 关注我的博客，获取最新的技术文章和项目更新
                  <br />
                  {'//'} 你也可以通过社交媒体与我交流
                </p>
                <Link href="/about" className="btn-neon">
                  <span className="mr-2">{'[>'}</span>
                  关于我
                  <span className="ml-2">{']'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
