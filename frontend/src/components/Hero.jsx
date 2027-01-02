import { Link } from 'react-router'

export default function Hero() {
  return (
    <section className="bg-blue-50 px-6 py-16 text-center">
      <h1 className="text-3xl font-bold sm:text-5xl">Understand official notices easily</h1>
      <p className="mt-4 text-gray-600">Simple explanations in your preferred language.</p>
      <Link to="/login" className="mt-6 inline-block rounded bg-blue-700 px-6 py-3 text-white">
        Get Started
      </Link>
    </section>
  )
}