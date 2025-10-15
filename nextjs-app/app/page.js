'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in (simple mock)
    const user = localStorage.getItem('currentUser')
    if (user) {
      setCurrentUser(JSON.parse(user))
    }

    // Mock posts data
    const mockPosts = [
      {
        id: 1,
        title: 'Welcome to IMP Blog',
        content: 'This is a simple blog application built with Next.js, Laravel, and Django demonstrating full CRUD functionality with authentication.',
        author: 'Admin',
        created_at: '2024-01-01'
      },
      {
        id: 2,
        title: 'Getting Started with Web Development',
        content: 'Learn how to build modern web applications with popular frameworks and best practices.',
        author: 'User1',
        created_at: '2024-01-02'
      }
    ]
    setPosts(mockPosts)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <nav className="navbar bg-base-100 shadow-lg">
        <div className="navbar-start">
          <Link href="/" className="btn btn-ghost text-xl">IMP Blog</Link>
        </div>
        
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><Link href="/posts">All Posts</Link></li>
            {currentUser && (
              <li><Link href="/posts/create">Create Post</Link></li>
            )}
          </ul>
        </div>
        
        <div className="navbar-end">
          {currentUser ? (
            <>
              <span className="mr-4">Hello, {currentUser.username}</span>
              <button 
                onClick={handleLogout} 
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
      </nav>

      {/* Hero Section */}
      <div className="hero min-h-[60vh] bg-base-100">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Welcome to IMP Blog</h1>
            <p className="py-6">
              A multi-stack blog application demonstrating Laravel, Django, and Next.js implementations.
            </p>
            <Link href="/posts" className="btn btn-primary">Browse Posts</Link>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Recent Posts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title">{post.title}</h3>
                <p className="text-gray-600">
                  By {post.author} • {new Date(post.created_at).toLocaleDateString()}
                </p>
                <p>{post.content.substring(0, 100)}...</p>
                <div className="card-actions justify-end">
                  <Link href={`/posts/${post.id}`} className="btn btn-primary">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}