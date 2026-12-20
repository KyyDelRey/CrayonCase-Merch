import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  phone: string
  address: string
  role: 'admin' | 'user'
}

export const useAuthStore = defineStore('auth', () => {
  const { apiFetch } = useApi()
  const { t, translateError } = useLocale()
  const tokenCookie = useCookie<string | null>('crayon_case_token', {
    maxAge: 60 * 60 * 24 * 7, // 7 hari
    sameSite: 'lax'
  })
  const userCookie = useCookie<User | null>('crayon_case_user', {
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax'
  })

  const token = ref<string | null>(tokenCookie.value || null)
  const user = ref<User | null>(userCookie.value || null)
  const loading = ref<boolean>(false)

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  const setAuth = (newToken: string, newUser: User) => {
    token.value = newToken
    user.value = newUser
    tokenCookie.value = newToken
    userCookie.value = newUser
  }

  const login = async (credentials: { email: string; password: string }) => {
    loading.value = true
    try {
      const res: any = await apiFetch('/auth/login', {
        method: 'POST',
        body: credentials
      })
      setAuth(res.token, res.user)
      return { success: true, message: t('auth.loginSuccess'), user: res.user }
    } catch (err: any) {
      const msg = translateError(err, 'auth.loginFailed')
      return {
        success: false,
        message: msg,
        errorSource: err,
        errorFallbackKey: 'auth.loginFailed'
      }
    } finally {
      loading.value = false
    }
  }

  const register = async (data: { name: string; email: string; password: string; phone?: string; address?: string }) => {
    loading.value = true
    try {
      const res: any = await apiFetch('/auth/register', {
        method: 'POST',
        body: data
      })
      setAuth(res.token, res.user)
      return { success: true, message: t('auth.registerSuccess'), user: res.user }
    } catch (err: any) {
      const msg = translateError(err, 'auth.registerFailed')
      return {
        success: false,
        message: msg,
        errorSource: err,
        errorFallbackKey: 'auth.registerFailed'
      }
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    tokenCookie.value = null
    userCookie.value = null
    navigateTo('/login')
  }

  const fetchMe = async () => {
    if (!token.value) return
    try {
      const res: any = await apiFetch('/auth/me')
      if (res?.user) {
        user.value = res.user
        userCookie.value = res.user
      }
    } catch (err) {
      logout()
    }
  }

  return {
    token,
    user,
    loading,
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    fetchMe
  }
})
