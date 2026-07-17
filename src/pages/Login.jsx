import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ email: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await API.post('/login', form)
      localStorage.setItem('token',   res.data.access_token)
localStorage.setItem('user_id', res.data.user_id)
localStorage.setItem('name',    res.data.name)

// Try to fetch their latest saved assessment
try {
  const latestRes = await API.get(`/latest-assessment/${res.data.user_id}`)
  if (latestRes.data.has_data) {
    localStorage.setItem('assessment', JSON.stringify(latestRes.data.assessment))
    localStorage.setItem('nutrition',  JSON.stringify(latestRes.data.nutrition))
    localStorage.setItem('exercise',   JSON.stringify(latestRes.data.exercise))
    navigate('/dashboard')
  } else {
    navigate('/assess')
  }
} catch {
  navigate('/assess')
}
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-teal-deep mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-6">Login to your MetaWell account</p>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" required placeholder="your@email.com"
              value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-mid"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" required placeholder="Your password"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-mid"
            />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-teal-mid text-white font-bold py-3 rounded-xl hover:bg-teal-deep transition">
            {loading ? 'Logging in...' : 'Login →'}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-teal-mid font-bold hover:underline">Register</Link>
        </p>
      </div>
    </div>
  )
}