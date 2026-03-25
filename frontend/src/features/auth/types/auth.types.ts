export type UserType = {
  id?: string
  name: string
  email: string
  cpf: string
  phone: string
  birthDate: string
  avatarUrl?: string | null
  avg_rating?: number
  rating_count?: number
}

export type LoginType = {
  email: string
  password: string
}

export type RegisterType = {
  userData: UserType
  password: string
}

export type AuthProviderValues = {
  user: UserType | null
  isAuthenticated: boolean
  isAuthInitialized: boolean
  login: ({ email, password }: LoginType) => void
  register: ({ userData, password }: RegisterType) => void
  logout: () => void
  updateUser: (data: UpdateProfileDTO) => Promise<void>
  uploadAvatar: (file: File) => Promise<void>
  showRegisterSuccess: boolean
  setShowRegisterSuccess: React.Dispatch<React.SetStateAction<boolean>>
  loading: boolean
}

/** Campos que o backend permite editar em PUT /users/me */
export type UpdateProfileDTO = {
  phone?: string
  avatarUrl?: string | null
  password?: string
}

export type RegisterUserDTO = Pick<
  UserType,
  'name' | 'cpf' | 'phone' | 'birthDate' | 'email'
> & { password: string }
