'use client'

import { createContext } from 'react'

import type { AuthProviderValues } from '../types'

export const AuthContext = createContext<AuthProviderValues>(
  {} as AuthProviderValues
)
