'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [currentUser, setCurrentUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/login')
      return
    }
    setCurrentUser(JSON.parse(user))
  }, [router])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in all fields!')
      return
    }

    // In real app, this would be an API call
    alert('Post created successfully!')
    router.push('/posts')
  }

  if (!currentUser) {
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
          <h1 className="text-xl font-semibold">Create New Post</h1>
        </div>
        <div className="navbar-end">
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
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-lg font-semibold">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter post title..."
                  className="input input-bordered input-lg"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-lg font-semibold">Content</span>
                </label>
                <textarea
                  placeholder="Write your post content here..."
                  className="textarea textarea-bordered h-64 textarea-lg"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-control mt-6">
                <div className="flex gap-4 justify-end">
                  <Link href="/posts" className="btn btn-ghost">Cancel</Link>
                  <button type="submit" className="btn btn-primary">Create Post</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}