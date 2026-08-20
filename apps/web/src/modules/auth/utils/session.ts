import Cookies from 'js-cookie'

export function saveSession(token: string) {
  Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' })
}

export function clearSession() {
  Cookies.remove('token')
}
