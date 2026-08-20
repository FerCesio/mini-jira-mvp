import { RegisterForm } from '../components/RegisterForm'

export function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafd]">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="text-3xl font-extrabold tracking-tight text-indigo-600">⬡ flow</span>
          <p className="mt-2 text-sm text-gray-400">Sign in to your workspace</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}
