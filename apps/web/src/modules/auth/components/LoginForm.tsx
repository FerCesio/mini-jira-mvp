import { Link } from 'react-router-dom'
import { useLogin } from '../hooks/useLogin'

export function LoginForm() {
  const { email, setEmail, password, setPassword, error, isLoading, handleSubmit } = useLogin()

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#ecebf2] bg-white px-8 py-10 shadow-sm"
    >
      <h1 className="mb-6 text-xl font-bold text-gray-800">Welcome back</h1>

      <div className="mb-4">
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-gray-600">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-[#ecebf2] px-3 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          placeholder="you@example.com"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-gray-600">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-[#ecebf2] px-3 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          placeholder="••••••••"
        />
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isLoading ? 'Signing in…' : 'Sign in'}
      </button>

      <Link to="/register" className="mt-4 block text-center text-sm font-medium text-indigo-600">
        Register
      </Link>
    </form>
  )
}
