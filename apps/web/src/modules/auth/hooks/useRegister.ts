import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../services/api'
import { saveSession } from '../utils/session'

export function useRegister() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      saveSession(data.accessToken)
      navigate('/dashboard')
    } catch (err: any) {
      const message = err?.response?.data?.message
      setError(message === 'Email already in use' ? 'That email is already registered.' : 'Something went wrong. Try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return { name, setName, email, setEmail, password, setPassword, error, isLoading, handleSubmit }
}
