// stores/cart.ts: Pinia store untuk manajemen state keranjang belanja.
// Pinia adalah state management untuk Vue. Store ini menyimpan:
// - items: daftar produk dalam keranjang
// - notification: untuk notifikasi toast di navbar
// - lastOrder: data pesanan terakhir setelah checkout sukses
//
// Setiap operasi CRUD juga memanggil REST API untuk sinkronisasi.
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// Base URL REST API FakeStore
const API_BASE = 'https://fakestoreapi.com'

// Tipe data untuk item di dalam keranjang
export interface CartItem {
  id: number
  title: string
  price: number
  image: string
  quantity: number
}

// Tipe data untuk state notifikasi (toast)
export interface NotificationState {
  message: string
  visible: boolean
}

// Tipe data untuk informasi pesanan setelah checkout
export interface OrderInfo {
  orderId: string
  customerName: string
  email: string
  phone: string
  address: string
  paymentMethod: string
  total: number
  itemsCount: number
  date: string
}

export const useCartStore = defineStore('cart', () => {
  // -- State (data reaktif) --
  const items = ref<CartItem[]>([])
  const notification = ref<NotificationState>({ message: '', visible: false })
  const lastOrder = ref<OrderInfo | null>(null)

  let notificationTimeout: ReturnType<typeof setTimeout> | null = null

  // -- Getter (computed) --
  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  // -- Actions (fungsi untuk mengubah state) --
  function showNotification(message: string, duration = 2000) {
    notification.value = { message, visible: true }
    if (notificationTimeout) clearTimeout(notificationTimeout)
    notificationTimeout = setTimeout(() => {
      notification.value = { message: '', visible: false }
    }, duration)
  }

  // addToCart: panggil API POST /carts lalu simpan ke store lokal.
  async function addToCart(product: Omit<CartItem, 'quantity'>) {
    // 1. Call API
    try {
      const payload = {
        userId: 1,
        date: new Date().toISOString().split('T')[0],
        products: [{ productId: product.id, quantity: 1 }],
      }
      await fetch(`${API_BASE}/carts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      // lanjut ke store lokal
    }

    // 2. Update store lokal
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
  }

  // removeFromCart: panggil API DELETE /carts/:id lalu hapus dari store lokal.
  async function removeFromCart(productId: number) {
    // 1. Call API
    try {
      await fetch(`${API_BASE}/carts/${productId}`, { method: 'DELETE' })
    } catch {
      // lanjut ke store lokal
    }

    // 2. Update store lokal
    items.value = items.value.filter((item) => item.id !== productId)
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = items.value.find((item) => item.id === productId)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }

  async function clearCart() {
    for (const item of items.value) {
      try {
        await fetch(`${API_BASE}/carts/${item.id}`, { method: 'DELETE' })
      } catch {
        // skip
      }
    }
    items.value = []
  }

  function setLastOrder(order: OrderInfo) {
    lastOrder.value = order
  }

  // fetchCartFromApi: mengambil data cart dari API (GET /carts) dan mengisi store.
  // Dipanggil saat halaman dimuat agar data cart tidak hilang setelah reload.
  async function fetchCartFromApi(
    productLookup: Map<number, { title: string; price: number; image: string }>,
  ) {
    try {
      const res = await fetch(`${API_BASE}/carts`)
      const carts: Array<{
        id: number
        userId: number
        date: string
        products: Array<{ productId: number; quantity: number }>
      }> = await res.json()

      // Cari cart terakhir milik userId=1
      const userCarts = carts
        .filter((c) => c.userId === 1)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      if (userCarts.length === 0) return
      const latest = userCarts[0]!

      // Map productId ke detail produk
      const restored: CartItem[] = []
      for (const cp of latest.products) {
        const detail = productLookup.get(cp.productId)
        if (detail) {
          restored.push({
            id: cp.productId,
            title: detail.title,
            price: detail.price,
            image: detail.image,
            quantity: cp.quantity,
          })
        }
      }
      items.value = restored
    } catch {
      // API offline — cart tetap kosong
    }
  }

  // checkout: kirim cart ke API POST /carts lalu redirect ke halaman sukses
  async function checkout(orderData: {
    name: string
    email: string
    phone: string
    address: string
    paymentMethod: string
  }) {
    // 1. POST /carts
    let result: { id?: number } = {}
    try {
      const payload = {
        userId: 1,
        date: new Date().toISOString().split('T')[0],
        products: items.value.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      }
      const res = await fetch(`${API_BASE}/carts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      result = await res.json()
    } catch {
      result = { id: Date.now() }
    }

    // 2. Simpan data pesanan ke store
    setLastOrder({
      orderId: `INV-${result.id ?? Date.now()}`,
      customerName: orderData.name,
      email: orderData.email,
      phone: orderData.phone,
      address: orderData.address,
      paymentMethod: orderData.paymentMethod,
      total: totalPrice.value,
      itemsCount: totalCount.value,
      date: new Date().toLocaleString('id-ID'),
    })

    // 3. Kosongkan keranjang
    items.value = []
  }

  return {
    items,
    totalCount,
    totalPrice,
    notification,
    lastOrder,
    showNotification,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setLastOrder,
    checkout,
    fetchCartFromApi,
  }
})
