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
    <div className="py-12 lg:py-20 animate-fade-in">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            文章列表
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            探索所有技术文章、项目经验和生活感悟
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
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
        ) : (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">暂无文章</h2>
            <p className="text-gray-500 mb-6">文章正在准备中，敬请期待...</p>
            <p className="text-sm text-gray-400">
              提示：在 content/posts 目录下添加 Markdown 文件来创建新文章
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
