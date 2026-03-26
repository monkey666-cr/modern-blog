import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPostSlugs, getPostBySlug, formatDate } from '@/lib/posts'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const post = await getPostBySlug(resolvedParams.slug)
  
  if (!post) {
    return {
      title: '文章未找到',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const resolvedParams = await params
  const post = await getPostBySlug(resolvedParams.slug)

  if (!post) {
    notFound()
  }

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

      <article className="container-custom relative">
        {/* Back Link - 终端风格 */}
        <Link
          href="/posts"
          className="inline-flex items-center text-cyber-cyan hover:text-glow-cyan mb-8 font-mono transition-all duration-300 group"
        >
          <span className="mr-2 text-cyber-magenta">{'['}</span>
          <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          返回文章列表
          <span className="ml-2 text-cyber-magenta">{']'}</span>
        </Link>

        {/* Article Header - 终端窗口 */}
        <header className="mb-12">
          <div className="card-cyber p-8 md:p-12">
            {/* 终端窗口头部 */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-cyber-gray/50">{post.slug}.md</span>
            </div>

            {/* 标签 */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tag-cyber"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* 标题 */}
            <h1 className="text-4xl md:text-5xl font-mono font-bold text-cyber-cyan mb-6 leading-tight text-glow-cyan">
              <span className="text-cyber-magenta mr-3 opacity-50">{'>'}</span>
              {post.title}
            </h1>

            {/* 元信息 */}
            <div className="flex items-center flex-wrap gap-4 text-sm font-mono text-cyber-gray/70">
              <div className="flex items-center">
                <span className="text-cyber-green mr-2">{'//'}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
              {post.author && (
                <>
                  <span className="text-cyber-cyan/30">|</span>
                  <div className="flex items-center">
                    <span className="text-cyber-magenta mr-2">@</span>
                    <span>{post.author}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-12 relative overflow-hidden rounded-lg border border-cyber-cyan/20">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-auto"
            />
            {/* 图片覆盖层 */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark/50 to-transparent" />
            {/* 角落装饰 */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyber-cyan" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyber-cyan" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyber-cyan" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyber-cyan" />
          </div>
        )}

        {/* Article Content - 终端窗口 */}
        <div className="card-cyber p-8 md:p-12 mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs font-mono text-cyber-gray/50">content.md</span>
          </div>
          
          <div
            className="prose-custom max-w-3xl"
            dangerouslySetInnerHTML={{ __html: post.content || '' }}
          />
        </div>

        {/* Article Footer - 终端窗口 */}
        <footer className="card-cyber p-8 relative overflow-hidden">
          {/* 背景效果 */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan/5 via-transparent to-cyber-magenta/5" />
          
          <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-mono font-bold text-cyber-cyan mb-1 text-glow-cyan">
                {'>'} SHARE_THIS
              </h3>
              <p className="text-cyber-gray/70 text-sm font-mono">
                {'//'} 分享给更多人看到
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-cyber-dark border border-cyber-cyan/30 flex items-center justify-center 
                         hover:border-cyber-cyan hover:shadow-neon-cyan transition-all duration-300 group"
                aria-label="Share on Twitter"
              >
                <svg className="w-5 h-5 text-cyber-gray group-hover:text-cyber-cyan transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-cyber-dark border border-cyber-magenta/30 flex items-center justify-center 
                         hover:border-cyber-magenta hover:shadow-neon-magenta transition-all duration-300 group"
                aria-label="Share on Facebook"
              >
                <svg className="w-5 h-5 text-cyber-gray group-hover:text-cyber-magenta transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </footer>
      </article>
    </div>
  )
}
