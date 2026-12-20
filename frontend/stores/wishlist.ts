import { defineStore } from 'pinia'
import { useToast } from '~/composables/useToast'

export interface WishlistProduct {
  id: number
  name: string
  price: number
  discount_price: number
  stock: number
  image_url: string
  rating?: number
  sold_count?: number
  category?: {
    id: number
    name: string
  }
}

export const useWishlistStore = defineStore('wishlist', () => {
  const { showToast } = useToast()
  const { t } = useLocale()

  const cookieWishlist = useCookie<WishlistProduct[]>('crayon_case_wishlist', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: 'lax'
  })

  const items = ref<WishlistProduct[]>(Array.isArray(cookieWishlist.value) ? [...cookieWishlist.value] : [])

  watch(
    items,
    (val) => {
      cookieWishlist.value = val
    },
    { deep: true }
  )

  const totalCount = computed(() => items.value.length)

  const isInWishlist = (productId: number) => {
    return items.value.some((p) => p.id === productId)
  }

  const toggleWishlist = (product: WishlistProduct) => {
    const idx = items.value.findIndex((p) => p.id === product.id)
    if (idx > -1) {
      items.value.splice(idx, 1)
      showToast(
        t('wishlist.toast.removedWishlist', { name: product.name }),
        'info',
        t('wishlist.toast.updatedTitle')
      )
      return false
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      })
      showToast(
        t('wishlist.toast.addedWishlist', { name: product.name }),
        'success',
        t('wishlist.toast.updatedTitle')
      )
      return true
    }
  }

  const addToWishlist = (product: WishlistProduct) => {
    if (!isInWishlist(product.id)) {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      })
      showToast(
        t('wishlist.toast.addedWishlist', { name: product.name }),
        'success',
        t('wishlist.toast.updatedTitle')
      )
    }
  }

  const removeFromWishlist = (productId: number) => {
    const idx = items.value.findIndex((p) => p.id === productId)
    if (idx > -1) {
      const removed = items.value.splice(idx, 1)[0]
      showToast(
        t('wishlist.toast.removedWishlist', { name: removed.name }),
        'info',
        t('wishlist.toast.updatedTitle')
      )
    }
  }

  const clearWishlist = () => {
    items.value = []
    showToast(t('wishlist.toast.cleared'), 'info', t('wishlist.toast.clearedTitle'))
  }

  return {
    items,
    totalCount,
    isInWishlist,
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist
  }
})
