import { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export const metadata: Metadata = {
  title: '文章列表',
  description: '浏览所有技术文章和生活感悟',
}

export default function PostsPage() {
  const posts = getAllPosts()

  return (
    <div className="py-12 lg:py-20 animate-fade-in relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 247, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 247, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative">
        {/* Page Header - 终端风格 */}
        <div className="text-center mb-16">
          {/* 终端窗口头部 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-t-lg">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs font-mono text-cyber-gray/50">posts.sh</span>
          </div>
          
          <div className="bg-cyber-darker border border-t-0 border-cyber-cyan/30 rounded-b-lg px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-mono font-bold text-cyber-cyan mb-4 text-glow-cyan">
              {'>'} ALL_POSTS
            </h1>
            <p className="text-cyber-gray/70 font-mono max-w-2xl mx-auto">
              {'//'} 探索所有技术文章、项目经验和生活感悟
            </p>
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-cyber-magenta to-transparent mx-auto mt-6" />
          </div>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <div key={post.slug} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <PostCard
                  slug={post.slug}
                  title={post.title}
                  date={post.date}
                  excerpt={post.excerpt}
                  tags={post.tags}
                  coverImage={post.coverImage}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block">
              {/* 终端窗口 */}
              <div className="flex items-center gap-2 px-4 py-2 bg-cyber-dark border border-cyber-cyan/30 rounded-t-lg">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-cyber-gray/50">error.sh</span>
              </div>
              
              <div className="bg-cyber-darker border border-t-0 border-cyber-cyan/30 rounded-b-lg p-12">
                <div className="w-24 h-24 bg-cyber-dark border-2 border-cyber-magenta/50 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-cyber-magenta/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-mono font-bold text-cyber-gray mb-2">
                  <span className="text-cyber-magenta mr-2">{'>'}</span>
                  暂无文章
                </h2>
                <p className="text-cyber-gray/50 font-mono text-sm mb-6">
                  {'//'} 文章正在准备中，敬请期待...
                </p>
                <div className="text-left bg-cyber-dark p-4 rounded border border-cyber-cyan/20">
                  <p className="text-xs font-mono text-cyber-green/70">
                    <span className="text-cyber-gray/50">{'>'}</span> 提示：在 <span className="text-cyber-cyan">content/posts</span> 目录下添加 Markdown 文件来创建新文章
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
