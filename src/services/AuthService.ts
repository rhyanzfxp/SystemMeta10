import { createClient } from '@/lib/supabase/server'
import { findUserRoleAndProfile } from '@/repositories/UserRepository'
import { loginSchema, signupSchema, resetPasswordSchema, updatePasswordSchema } from '@/models/AuthModel'
import { translateAuthError } from '@/lib/auth/messages'

export async function login(emailInput: string, passwordInput: string) {
  const validation = loginSchema.safeParse({ email: emailInput, password: passwordInput })
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {}
    const flattened = validation.error.flatten().fieldErrors
    Object.entries(flattened).forEach(([key, value]) => {
      if (value && value.length > 0) fieldErrors[key] = value[0]
    })
    return { success: false, errors: fieldErrors }
  }

  const supabase = createClient()
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: emailInput,
    password: passwordInput,
  })

  if (error || !authData.user) {
    return { success: false, error: translateAuthError(error?.message || 'Erro ao fazer login') }
  }

  const profile = await findUserRoleAndProfile(authData.user.id)
  if (!profile) {
    await supabase.auth.signOut()
    return { success: false, error: 'Perfil não encontrado. Contate o suporte.' }
  }

  return { success: true, user: authData.user, profile }
}

export async function signUp(nome: string, emailInput: string, passwordInput: string, confirmPasswordInput: string, origin: string) {
  const validation = signupSchema.safeParse({ nome, email: emailInput, password: passwordInput, confirmPassword: confirmPasswordInput })
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {}
    const flattened = validation.error.flatten().fieldErrors
    Object.entries(flattened).forEach(([key, value]) => {
      if (value && value.length > 0) fieldErrors[key] = value[0]
    })
    return { success: false, errors: fieldErrors }
  }

  const supabase = createClient()
  const { error } = await supabase.auth.signUp({
    email: emailInput,
    password: passwordInput,
    options: {
      data: { nome },
      emailRedirectTo: `${origin}/api/auth/callback`,
    }
  })

  if (error) {
    return { success: false, error: translateAuthError(error.message) }
  }

  return { success: true }
}

export async function resetPassword(emailInput: string, origin: string) {
  const validation = resetPasswordSchema.safeParse({ email: emailInput })
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {}
    const flattened = validation.error.flatten().fieldErrors
    Object.entries(flattened).forEach(([key, value]) => {
      if (value && value.length > 0) fieldErrors[key] = value[0]
    })
    return { success: false, errors: fieldErrors }
  }

  const supabase = createClient()
  const { error } = await supabase.auth.resetPasswordForEmail(emailInput, {
    redirectTo: `${origin}/api/auth/callback?next=/redefinir-senha`,
  })

  if (error) {
    return { success: false, error: translateAuthError(error.message) }
  }

  return { success: true, message: 'Email enviado com sucesso!' }
}

export async function logout() {
  const supabase = createClient()
  await supabase.auth.signOut()
}

export async function updatePassword(passwordInput: string, confirmPasswordInput: string) {
  const validation = updatePasswordSchema.safeParse({ password: passwordInput, confirmPassword: confirmPasswordInput })
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {}
    const flattened = validation.error.flatten().fieldErrors
    Object.entries(flattened).forEach(([key, value]) => {
      if (value && value.length > 0) fieldErrors[key] = value[0]
    })
    return { success: false, errors: fieldErrors }
  }

  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Sessão expirada. Solicite uma nova recuperação de senha.' }
  }

  const { error } = await supabase.auth.updateUser({
    password: passwordInput,
  })

  if (error) {
    return { success: false, error: translateAuthError(error.message) }
  }

  return { success: true, message: 'Senha alterada com sucesso!' }
}

export async function getRedirectTargetIfLoggedIn() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { path: null }

  const profile = await findUserRoleAndProfile(user.id)
  if (!profile) return { path: null }

  if (profile.role === 'admin') return { path: '/admin' }
  if (profile.role === 'professor') return { path: '/admin/questoes' }
  return { path: '/aluno/dashboard' }
}
