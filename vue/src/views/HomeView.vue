<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import ProductList from '@/components/ProductList.vue'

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

const product = reactive({
  id: 123,
  nama: 'Sepatu',
  harga: 200000,
  stok: 30,
})

const totalBeli = ref(0)

const apakahProdukMasihAda = computed(() => product.stok >= totalBeli.value)

// Data produk dari API
const products = ref<Product[]>([])

// onMounted: lifecycle hook yang dijalankan setelah komponen dipasang (mount) ke DOM.
// Biasanya digunakan untuk fetch data dari API saat komponen pertama kali dirender.
onMounted(async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products')
    products.value = await response.json()
  } catch (error) {
    console.error('Gagal fetch produk:', error)
  }
})

const tambahStok = () => {
  product.stok = product.stok + 1 // stok++
}
const kurangiStok = () => {
  if (product.stok > 0) {
    product.stok--
  }
}

const handleAddToCart = (product: Product) => {
  alert(`Produk "${product.title}" ditambahkan ke keranjang!`)
}
</script>

<template>
  <main class="space-y-4 p-8">
    <div class="font-bold">Stok {{ product.nama }} : {{ product.stok }}</div>
    <div class="flex gap-2">
      <button class="border border-blue-600 p-2 rounded-lg" @click="tambahStok">Tambah Stok</button>
      <button class="border border-blue-600 p-2 rounded-lg" @click="kurangiStok">
        Kurangi Stok
      </button>
    </div>

    <h6 class="font-bold">Product List</h6>
    <!--
      ProductList menerima props `products` (data dari API)
      dan mendengarkan event `add-to-cart` yang di-emit saat tombol Beli diklik.
    -->
    <ProductList :products="products" @add-to-cart="handleAddToCart" />

    <h6 class="font-bold">Beli Produk</h6>
    <div><input class="border border-gray-200 p-2 rounded-lg" v-model="totalBeli" /> pcs</div>
    <p v-if="apakahProdukMasihAda">Total Produk yang dibeli: {{ totalBeli }}</p>
    <p v-else>Prodiuk HABIS!!!</p>
  </main>
</template>
