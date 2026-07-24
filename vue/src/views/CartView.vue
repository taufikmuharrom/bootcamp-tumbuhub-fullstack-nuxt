<!--
  CartView.vue: halaman keranjang belanja.
  - Menampilkan daftar produk yang sudah ditambahkan ke keranjang.
  - Bisa mengubah quantity (+/-), menghapus item, atau kosongkan keranjang.
  - Tombol "Bayar Sekarang" untuk lanjut ke halaman checkout.
-->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

// handleRemove: menghapus item dari keranjang berdasarkan id
function handleRemove(id: number, title: string) {
  cartStore.removeFromCart(id)
  cartStore.showNotification(`"${title}" dihapus dari keranjang`)
}

// handleClear: mengosongkan seluruh isi keranjang
function handleClear() {
  cartStore.clearCart()
  cartStore.showNotification('Keranjang dikosongkan')
}
</script>

<template>
  <div class="p-8 max-w-3xl mx-auto space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">Cart</h1>
      <!-- Tombol kosongkan keranjang, hanya muncul jika ada item -->
      <button
        v-if="cartStore.items.length > 0"
        class="text-sm text-red-500 border border-red-500 rounded-lg px-3 py-1 hover:bg-red-500 hover:text-white transition"
        @click="handleClear"
      >
        Kosongkan Keranjang
      </button>
    </div>

    <!-- Pesan jika keranjang kosong -->
    <div v-if="cartStore.items.length === 0" class="text-gray-500 text-center py-12">
      Keranjang belanja masih kosong.
    </div>

    <!-- Daftar item di keranjang -->
    <div v-for="item in cartStore.items" :key="item.id" class="flex gap-4 border border-gray-200 rounded-lg p-4 items-center">
      <img :src="item.image" class="size-20 object-contain" />
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold truncate">{{ item.title }}</h3>
        <p class="text-green-600 font-medium">${{ item.price }}</p>
      </div>
      <!-- Kontrol quantity (+/-) -->
      <div class="flex items-center gap-2">
        <button
          class="border border-gray-300 rounded size-7 hover:bg-gray-100"
          @click="cartStore.updateQuantity(item.id, Math.max(1, item.quantity - 1))"
        >
          -
        </button>
        <span class="w-6 text-center">{{ item.quantity }}</span>
        <button
          class="border border-gray-300 rounded size-7 hover:bg-gray-100"
          @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
        >
          +
        </button>
      </div>
      <!-- Subtotal per item -->
      <div class="text-right min-w-20">
        <p class="font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</p>
      </div>
      <!-- Tombol hapus item -->
      <button
        class="text-red-400 hover:text-red-600 text-sm"
        @click="handleRemove(item.id, item.title)"
      >
        Hapus
      </button>
    </div>

    <!-- Footer: tombol checkout dan total harga -->
    <div
      v-if="cartStore.items.length > 0"
      class="border-t border-gray-200 pt-4 flex items-center justify-between"
    >
      <RouterLink
        to="/checkout"
        class="bg-blue-600 text-white rounded-lg px-6 py-2 font-semibold hover:bg-blue-700 transition"
      >
        Bayar Sekarang
      </RouterLink>
      <p class="text-lg font-bold">Total: ${{ cartStore.totalPrice.toFixed(2) }}</p>
    </div>
  </div>
</template>
