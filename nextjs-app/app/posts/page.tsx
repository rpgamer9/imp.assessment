'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function PostsPage() {
  const [posts, setPosts] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const router = useRouter()
  const postsPerPage = 10

  useEffect(() => {
    const user = localStorage.getItem('currentUser')
    if (user) {
      setCurrentUser(JSON.parse(user))
    }

    // Mock posts data
    const mockPosts = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      title: `Post ${i + 1}`,
      content: `This is the content of post ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
      author: i % 3 === 0 ? 'Admin' : `User${i % 3}`,
      created_at: new Date(2024, 0, i + 1).toISOString(),
      isAuthor: user ? JSON.parse(user).username === (i % 3 === 0 ? 'Admin' : `User${i % 3}`) : false
    }))
    setPosts(mockPosts)
  }, [])

  const handleDelete = (postId) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== postId))
    }
  }

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost)
  const totalPages = Math.ceil(posts.length / postsPerPage)

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-lg">
        <div className="navbar-start">
          <Link href="/" className="btn btn-ghost text-xl">IMP Blog</Link>
        </div>
        <div className="navbar-end">
          {currentUser ? (
            <>
              <span className="mr-4">Hello, {currentUser.username}</span>
              <button 
                onClick={() => {
                  localStorage.removeItem('currentUser')
                  setCurrentUser(null)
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

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">All Posts</h1>
          {currentUser && (
            <Link href="/posts/create" className="btn btn-primary">Create Post</Link>
          )}
        </div>

        <div className="grid gap-6">
          {currentPosts.map((post) => (
            <div key={post.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">{post.title}</h2>
                <p className="text-gray-600">
                  By {post.author} • {new Date(post.created_at).toLocaleDateString()}
                </p>
                <p>{post.content.substring(0, 200)}...</p>
                <div className="card-actions justify-end">
                  <Link href={`/posts/${post.id}`} className="btn btn-primary">Read More</Link>
                  {currentUser && post.isAuthor && (
                    <>
                      <Link href={`/posts/${post.id}/edit`} className="btn btn-secondary">Edit</Link>
                      <button 
                        onClick={() => handleDelete(post.id)} 
                        className="btn btn-error"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="join flex justify-center mt-6">
          <button
            className="join-item btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="join-item btn btn-primary">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="join-item btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}