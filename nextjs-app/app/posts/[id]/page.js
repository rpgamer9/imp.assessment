'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'

export default function PostDetail() {
  const [post, setPost] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const params = useParams()
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem('currentUser')
    if (user) {
      setCurrentUser(JSON.parse(user))
    }

    // Mock post data - in real app, this would be an API call
    const mockPost = {
      id: parseInt(params.id),
      title: `Post ${params.id}`,
      content: `This is the detailed content of post ${params.id}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

      This post demonstrates the detailed view functionality of the IMP Blog application. Users can read full posts here and authorized users can edit or delete their own posts.`,
      author: params.id % 3 === 0 ? 'Admin' : `User${params.id % 3}`,
      created_at: new Date(2024, 0, parseInt(params.id)).toISOString(),
      isAuthor: user ? JSON.parse(user).username === (params.id % 3 === 0 ? 'Admin' : `User${params.id % 3}`) : false
    }
    
    setPost(mockPost)
  }, [params.id])

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this post?')) {
      // In real app, this would be an API call
      alert('Post deleted successfully!')
      router.push('/posts')
    }
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-lg">
        <div className="navbar-start">
          <Link href="/" className="btn btn-ghost text-xl">IMP Blog</Link>
        </div>
        <div className="navbar-center">
          <Link href="/posts" className="btn btn-ghost">Back to Posts</Link>
        </div>
        <div className="navbar-end">
          {currentUser ? (
            <>
              <span className="mr-4">Hello, {currentUser.username}</span>
              <button 
                onClick={() => {
                  localStorage.removeItem('currentUser')
                  router.push('/')
                }} 
                className="btn btn-outline btn-error"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost">Login</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <article className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="card-title text-4xl mb-2">{post.title}</h1>
                <p className="text-gray-600 text-lg">
                  By <span className="font-semibold">{post.author}</span> • 
                  {' '}{new Date(post.created_at).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              {currentUser && post.isAuthor && (
                <div className="flex gap-2">
                  <Link 
                    href={`/posts/${post.id}/edit`} 
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={handleDelete} 
                    className="btn btn-error btn-sm"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {post.content}
              </p>
            </div>

            <div className="card-actions justify-end mt-6">
              <Link href="/posts" className="btn btn-ghost">Back to All Posts</Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}