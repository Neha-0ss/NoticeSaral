import { Link } from 'react-router'

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-blue-700 px-6 py-4 text-white">
      <Link to="/" className="text-xl font-bold">
        NoticeSaral
      </Link>

      <div className="flex flex-wrap gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <Link
        to="/login"
        aria-label="Profile"
        className="rounded-full bg-white p-1 text-xl"
      >
        👤
      </Link>
    </nav>
  )
}