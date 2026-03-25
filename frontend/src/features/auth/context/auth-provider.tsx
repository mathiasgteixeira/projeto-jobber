'use client'

import type {
  LoginType,
  RegisterType,
  UpdateProfileDTO,
  UserType
} from '../types'
import { useState, useEffect } from 'react'
import { AuthContext } from './auth-context'
import { authService, usersService } from '../api'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null)
  const [showRegisterSuccess, setShowRegisterSuccess] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [isAuthInitialized, setIsAuthInitialized] = useState(false)

  useEffect(() => {
    usersService
      .getMe()
      .then((me) => {
        setUser(me ?? null)
      })
      .catch(() => setUser(null))
      .finally(() => setIsAuthInitialized(true))
  }, [])

  const login = async ({ email, password }: LoginType) => {
    setLoading(true)
    try {
      const loggedUser = await authService.login({ email, password })
      setUser(loggedUser ?? null)
    } finally {
      setLoading(false)
    }
  }

  const register = async ({ userData, password }: RegisterType) => {
    setLoading(true)
    try {
      await usersService.registerUser({ ...userData, password })
      const loggedUser = await authService.login({
        email: userData.email,
        password
      })
      setUser(loggedUser ?? null)
      setShowRegisterSuccess(true)
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } finally {
      setUser(null)
      setShowRegisterSuccess(false)
    }
  }

  const updateUser = async (data: UpdateProfileDTO) => {
    const updated = await usersService.updateMe(data)
    setUser(updated)
  }

  const uploadAvatar = async (file: File) => {
    const updated = await usersService.uploadAvatar(file)
    setUser(updated)
  }

  const values = {
    user,
    isAuthenticated: !!user,
    isAuthInitialized,
    login,
    register,
    logout,
    updateUser,
    uploadAvatar,
    showRegisterSuccess,
    setShowRegisterSuccess,
    loading
  }
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}
