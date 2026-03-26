import Link from 'next/link'
import { formatDate } from '@/lib/posts'

interface PostCardProps {
  slug: string
  title: string
  date: string
  excerpt: string
  tags?: string[]
  coverImage?: string
}

export default function PostCard({
  slug,
  title,
  date,
  excerpt,
  tags = [],
  coverImage,
}: PostCardProps) {
  return (
    <article className="card-cyber group">
      {/* 封面图片 */}
      {coverImage && (
        <Link href={`/posts/${slug}`} className="block overflow-hidden relative">
          <div className="aspect-video bg-cyber-dark relative">
            <img
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            />
            {/* 图片覆盖层 */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-60" />
            {/* 扫描线效果 */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          {/* 角落装饰 */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>
      )}
      
      <div className="p-6 relative">
        {/* 顶部装饰线 */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />
        
        {/* 日期和标签 */}
        <div className="flex items-center flex-wrap gap-2 mb-4">
          <time 
            dateTime={date} 
            className="text-cyber-green font-mono text-xs flex items-center"
          >
            <span className="mr-1 opacity-50">{'//'}</span>
            {formatDate(date)}
          </time>
          {tags.length > 0 && (
            <>
              <span className="text-cyber-cyan/30">|</span>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="tag-cyber"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        
        {/* 标题 */}
        <Link href={`/posts/${slug}`} className="block group/title">
          <h2 className="text-xl font-mono font-bold text-cyber-gray mb-3 
                       group-hover/title:text-cyber-cyan transition-colors duration-300
                       relative inline-block">
            <span className="text-cyber-magenta mr-2 opacity-50">{'>'}</span>
            {title}
            {/* 下划线动画 */}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-cyan 
                           group-hover/title:w-full transition-all duration-300" />
          </h2>
        </Link>
        
        {/* 摘要 */}
        <p className="text-cyber-gray/70 mb-4 line-clamp-2 text-sm leading-relaxed">
          {excerpt}
        </p>
        
        {/* 阅读更多按钮 */}
        <Link
          href={`/posts/${slug}`}
          className="inline-flex items-center text-cyber-cyan font-mono text-sm 
                   hover:text-glow-cyan transition-all duration-300 group/link"
        >
          <span className="mr-2">{'[>'}</span>
          <span>阅读更多</span>
          <svg
            className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span className="ml-1">{']'}</span>
        </Link>
        
        {/* 底部装饰 */}
        <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyber-magenta/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </article>
  )
}
