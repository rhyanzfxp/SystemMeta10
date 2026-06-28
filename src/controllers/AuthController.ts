import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import * as AuthService from '@/services/AuthService'
import { AuthState } from '@/models/AuthModel'

function getOrigin() {
  const host = headers().get('host')
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https'
  return `${protocol}://${host}`
}

export async function handleLogin(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const redirectTo = formData.get('redirect') as string

  const result = await AuthService.login(email, password)

  if (!result.success) {
    return { success: false, error: result.error, errors: result.errors }
  }

  // Se logou com sucesso, redireciona de acordo com o perfil
  const profile = result.profile
  if (redirectTo && redirectTo.startsWith('/') && !redirectTo.startsWith('//') && !redirectTo.includes(':') && !redirectTo.includes('\\')) {
    redirect(redirectTo)
  } else if (profile?.role === 'admin') {
    redirect('/admin')
  } else if (profile?.role === 'professor') {
    redirect('/admin/questoes')
  } else {
    redirect('/aluno/dashboard')
  }
}

export async function handleSignUp(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const nome = formData.get('nome') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  const origin = getOrigin()
  const result = await AuthService.signUp(nome, email, password, confirmPassword, origin)

  if (!result.success) {
    return { success: false, error: result.error, errors: result.errors }
  }

  redirect('/verificar-email')
}

export async function handleResetPassword(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const email = formData.get('email') as string
  const origin = getOrigin()

  const result = await AuthService.resetPassword(email, origin)

  if (!result.success) {
    return { success: false, error: result.error, errors: result.errors }
  }

  return { success: true, message: result.message }
}

export async function handleLogout() {
  await AuthService.logout()
  redirect('/login')
}

export async function handleUpdatePassword(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  const result = await AuthService.updatePassword(password, confirmPassword)

  if (!result.success) {
    return { success: false, error: result.error, errors: result.errors }
  }

  return { success: true, message: result.message }
}

export async function getRedirectTarget() {
  return AuthService.getRedirectTargetIfLoggedIn()
}
