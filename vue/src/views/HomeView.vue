<!--
  HomeView.vue: halaman utama / beranda.
  - Menampilkan demo stok produk dan input jumlah pembelian.
  - Fetch data produk dari FakeStoreAPI dan ditampilkan lewat ProductList.
  - Mengintegrasikan cart store untuk fitur add-to-cart.
-->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import ProductList from '@/components/ProductList.vue'
import { useCartStore } from '@/stores/cart'

// Interface untuk data produk dari API
interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

// Data produk dari API
const products = ref<Product[]>([])

// Mengakses cart store untuk menambahkan produk ke keranjang
const cartStore = useCartStore()

// onMounted: fetch produk + restore cart dari API agar tidak hilang setelah reload.
onMounted(async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products')
    products.value = await response.json()

    // Restore cart dari API setelah produk tersedia
    const productMap = new Map(
      products.value.map((p) => [p.id, { title: p.title, price: p.price, image: p.image }]),
    )
    await cartStore.fetchCartFromApi(productMap)
  } catch (error) {
    console.error('Gagal fetch produk:', error)
  }
})

// handleAddToCart: panggil store (yang juga memanggil API)
const handleAddToCart = (product: Product) => {
  cartStore.addToCart({
    id: product.id,
    title: product.title,
    price: product.price,
    image: product.image,
  })
  cartStore.showNotification(`"${product.title}" ditambahkan ke keranjang!`)
}
</script>

<template>
  <main class="space-y-4 p-8">
    <h6 class="font-bold">Product List</h6>
    <!--
      ProductList menerima props `products` (data dari API)
      dan mendengarkan event `add-to-cart` yang di-emit saat tombol Add to Chart diklik.
    -->
    <ProductList :products="products" @add-to-cart="handleAddToCart" />
  </main>
</template>
