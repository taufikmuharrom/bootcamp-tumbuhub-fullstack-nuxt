<!--
  NavbarComponent.vue: navigasi utama aplikasi.
  - Menampilkan link Home dan Cart.
  - Cart badge: lingkaran merah dengan jumlah item di keranjang.
  - Notifikasi toast hijau yang muncul ketika ada aksi (tambah/hapus/checkout).
-->
<template>
  <header class="p-8 bg-gray-300">
    <nav class="flex gap-8 items-center">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/cart" class="relative">
        Cart
        <!-- Badge jumlah item, hanya muncul jika cartCount > 0 -->
        <span
          v-if="cartCount > 0"
          class="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full size-5 flex items-center justify-center"
        >
          {{ cartCount }}
        </span>
      </RouterLink>
      <!-- Toast notifikasi dari cartStore -->
      <div
        v-if="cartStore.notification.visible"
        class="ml-4 px-3 py-1 bg-green-600 text-white text-sm rounded-lg transition-opacity"
      >
        {{ cartStore.notification.message }}
      </div>
    </nav>
  </header>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'

// Mengakses store keranjang untuk mendapatkan jumlah item
const cartStore = useCartStore()
const cartCount = computed(() => cartStore.totalCount)
</script>
