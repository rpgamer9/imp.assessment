'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Mock login - in real app, this would be an API call
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === formData.email && u.password === formData.password)
    
    if (user) {
      // Remove password before storing
      const { password, ...userWithoutPassword } = user
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
      router.push('/posts')
    } else {
      setError('Invalid email or password!')
      
      // For demo purposes, create a test user if none exists
      if (users.length === 0) {
        const testUser = {
          id: 1,
          username: 'demo',
          email: 'demo@example.com',
          password: 'password123'
        }
        localStorage.setItem('users', JSON.stringify([testUser]))
        setError('No users found. A demo account has been created. Try: demo@example.com / password123')
      }
    }
  }

  const handleDemoLogin = () => {
    // Auto-fill demo credentials
    setFormData({
      email: 'demo@example.com',
      password: 'password123'
    })
    
    const demoUser = {
      id: 1,
      username: 'demo',
      email: 'demo@example.com',
      password: 'password123'
    }
    
    // Ensure demo user exists
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if (!users.find(u => u.email === demoUser.email)) {
      localStorage.setItem('users', JSON.stringify([...users, demoUser]))
    }
    
    // Auto login after 500ms
    setTimeout(() => {
      const { password, ...userWithoutPassword } = demoUser
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
      router.push('/posts')
    }, 500)
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center py-12">
      <div className="card bg-base-100 shadow-xl w-96">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl mb-4">Login</h2>
          
          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
            
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary">Login</button>
            </div>
          </form>

          {/* Demo Login Button */}
          <div className="divider">OR</div>
          
          <button 
            onClick={handleDemoLogin}
            className="btn btn-outline btn-info"
          >
            Login with Demo Account
          </button>
          
          <div className="text-center mt-4">
            <span className="text-sm">
              Don't have an account?{' '}
              <Link href="/register" className="link link-primary">Register here</Link>
            </span>
          </div>

          {/* Demo Credentials Info */}
          <div className="mt-4 p-4 bg-base-300 rounded-lg">
            <h3 className="font-bold text-sm mb-2">Demo Credentials:</h3>
            <p className="text-xs">Email: demo@example.com</p>
            <p className="text-xs">Password: password123</p>
          </div>
        </div>
      </div>
    </div>
  )
}