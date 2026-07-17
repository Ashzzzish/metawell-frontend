import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate   = useNavigate()
  const isLoggedIn = !!localStorage.getItem('token')

  const logout = () => {
    localStorage.clear()
    navigate('/')
  }

  return (
    <nav className="bg-teal-deep text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <Link to="/" className="text-2xl font-bold text-amber-400">
        Meta<span className="text-white">Well</span>
      </Link>

      <div className="flex gap-6 items-center">
        <Link to="/disorders" className="hover:text-amber-400 transition">
          Disorders
        </Link>

        {isLoggedIn ? (
          <>
            <Link to="/assess" className="hover:text-amber-400 transition">
              Assessment
            </Link>
            <Link to="/dashboard" className="hover:text-amber-400 transition">
              Dashboard
            </Link>
            <Link to="/progress" className="hover:text-amber-400 transition">
            Progress
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-amber-400 transition">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-amber-400 text-gray-900 font-bold px-4 py-2 rounded-lg hover:bg-amber-500 transition"
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}