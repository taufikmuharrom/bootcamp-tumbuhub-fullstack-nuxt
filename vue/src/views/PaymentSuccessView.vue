<!--
  PaymentSuccessView.vue: halaman konfirmasi setelah pembayaran berhasil.
  - Menampilkan centang hijau dan pesan sukses.
  - Menampilkan detail pesanan dari cartStore.lastOrder.
  - Tombol "Kembali Belanja" untuk kembali ke halaman utama.
-->
<script setup lang="ts">
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="p-8 max-w-2xl mx-auto space-y-6 text-center">
    <!-- Ikon centang sukses -->
    <div class="text-6xl">&#10004;</div>
    <h1 class="text-2xl font-bold text-green-600">Pembayaran Berhasil!</h1>
    <p class="text-gray-600">Terima kasih, pesanan Anda sedang diproses.</p>

    <!-- Detail pesanan dari store -->
    <div
      v-if="cartStore.lastOrder"
      class="border border-gray-200 rounded-lg p-6 text-left space-y-3"
    >
      <h2 class="font-semibold text-lg mb-2">Detail Pesanan</h2>

      <div class="grid grid-cols-2 gap-2 text-sm">
        <span class="text-gray-500">No. Invoice</span>
        <span class="font-medium">{{ cartStore.lastOrder.orderId }}</span>

        <span class="text-gray-500">Nama</span>
        <span class="font-medium">{{ cartStore.lastOrder.customerName }}</span>

        <span class="text-gray-500">Email</span>
        <span class="font-medium">{{ cartStore.lastOrder.email }}</span>

        <span class="text-gray-500">Telepon</span>
        <span class="font-medium">{{ cartStore.lastOrder.phone }}</span>

        <span class="text-gray-500">Alamat</span>
        <span class="font-medium">{{ cartStore.lastOrder.address }}</span>

        <span class="text-gray-500">Pembayaran</span>
        <span class="font-medium">{{ cartStore.lastOrder.paymentMethod }}</span>

        <span class="text-gray-500">Total Item</span>
        <span class="font-medium">{{ cartStore.lastOrder.itemsCount }}</span>

        <span class="text-gray-500">Total Bayar</span>
        <span class="font-bold text-green-600">${{ cartStore.lastOrder.total.toFixed(2) }}</span>

        <span class="text-gray-500">Tanggal</span>
        <span class="font-medium">{{ cartStore.lastOrder.date }}</span>
      </div>
    </div>

    <p v-else class="text-gray-400 italic">Tidak ada data pesanan.</p>

    <RouterLink
      to="/"
      class="inline-block mt-4 bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700 transition"
    >
      Kembali Belanja
    </RouterLink>
  </div>
</template>
