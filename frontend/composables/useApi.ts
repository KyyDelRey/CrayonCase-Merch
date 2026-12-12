export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase || '/api'

  const getHeaders = (customHeaders: Record<string, string> = {}) => {
    const token = useCookie<string | null>('crayon_case_token').value
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    return headers
  }

  const apiFetch = async <T>(endpoint: string, options: any = {}): Promise<T> => {
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    const normalizedBase = baseURL.replace(/\/$/, '')
    const prefix = normalizedBase.endsWith('/api') && /^\/api(?:\/|\?|$)/.test(path)
      ? normalizedBase.slice(0, -4)
      : normalizedBase
    const url = `${prefix}${path}`
    const headers = getHeaders(options.headers || {})
    if (typeof FormData !== 'undefined' && options.body instanceof FormData) {
      delete headers['Content-Type']
    }
    return await $fetch<T>(url, {
      ...options,
      headers
    })
  }

  const get = async <T>(endpoint: string, options: any = {}): Promise<T> => {
    return apiFetch<T>(endpoint, { ...options, method: 'GET' })
  }

  const post = async <T>(endpoint: string, body?: any, options: any = {}): Promise<T> => {
    return apiFetch<T>(endpoint, { ...options, method: 'POST', body })
  }

  const put = async <T>(endpoint: string, body?: any, options: any = {}): Promise<T> => {
    return apiFetch<T>(endpoint, { ...options, method: 'PUT', body })
  }

  const del = async <T>(endpoint: string, options: any = {}): Promise<T> => {
    return apiFetch<T>(endpoint, { ...options, method: 'DELETE' })
  }

  return {
    baseURL,
    apiFetch,
    getHeaders,
    get,
    post,
    put,
    delete: del
  }
}
