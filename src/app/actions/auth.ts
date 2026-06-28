'use server'

import * as AuthController from '@/controllers/AuthController'
import { AuthState } from '@/models/AuthModel'

export async function loginAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  return AuthController.handleLogin(prevState, formData)
}

export async function signUpAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  return AuthController.handleSignUp(prevState, formData)
}

export async function resetPasswordAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  return AuthController.handleResetPassword(prevState, formData)
}

export async function logoutAction() {
  return AuthController.handleLogout()
}

export async function updatePasswordAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  return AuthController.handleUpdatePassword(prevState, formData)
}

export async function getRedirectTargetIfLoggedIn(): Promise<{ path: string | null }> {
  return AuthController.getRedirectTarget()
}
