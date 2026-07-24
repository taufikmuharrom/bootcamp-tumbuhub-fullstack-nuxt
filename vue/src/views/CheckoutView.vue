<!--
  CheckoutView.vue: halaman checkout / pembayaran.
  - Form data pembeli: nama, email, telepon, alamat, metode bayar.
  - Ringkasan pesanan: daftar item yang akan dibeli.
  - Tombol "Bayar Sekarang" memproses pembayaran via cartStore.checkout()
    yang memanggil API orders & payments, lalu redirect ke halaman sukses.
-->
<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

// -- Form data pembeli --
const form = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  paymentMethod: 'transfer',
})

// -- State error validasi --
const errors = reactive<Record<string, string>>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

const isSubmitting = computed(() => submitting)
let submitting = false

function validate() {
  let valid = true
  errors.name = !form.name.trim() ? 'Nama wajib diisi' : ''
  errors.email = !form.email.trim() ? 'Email wajib diisi' : ''
  errors.phone = !form.phone.trim() ? 'No. telepon wajib diisi' : ''
  errors.address = !form.address.trim() ? 'Alamat wajib diisi' : ''
  if (errors.name || errors.email || errors.phone || errors.address) valid = false
  return valid
}

// handleCheckout: panggil store.checkout() yang internally memanggil API
async function handleCheckout() {
  if (!validate()) return

  submitting = true

  try {
    await cartStore.checkout({
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      paymentMethod: form.paymentMethod,
    })
    cartStore.showNotification('Pembayaran berhasil!')
    router.push('/payment-success')
  } catch {
    cartStore.showNotification('Gagal memproses pembayaran, coba lagi.')
  } finally {
    submitting = false
  }
}
</script>

<template>
  <div class="p-8 max-w-4xl mx-auto space-y-8">
    <h1 class="text-2xl font-bold">Checkout</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Kolom kiri: Form Data Pembeli -->
      <div class="space-y-4">
        <h2 class="text-lg font-semibold">Data Pembeli</h2>

        <div>
          <label class="block text-sm font-medium mb-1">Nama Lengkap</label>
          <input
            v-model="form.name"
            class="w-full border border-gray-300 rounded-lg p-2"
            placeholder="Nama lengkap"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input
            v-model="form.email"
            class="w-full border border-gray-300 rounded-lg p-2"
            placeholder="email@example.com"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">No. Telepon</label>
          <input
            v-model="form.phone"
            class="w-full border border-gray-300 rounded-lg p-2"
            placeholder="08123456789"
          />
          <p v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Alamat Pengiriman</label>
          <textarea
            v-model="form.address"
            class="w-full border border-gray-300 rounded-lg p-2"
            rows="3"
            placeholder="Alamat lengkap"
          />
          <p v-if="errors.address" class="text-red-500 text-sm mt-1">{{ errors.address }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Metode Pembayaran</label>
          <select
            v-model="form.paymentMethod"
            class="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="transfer">Transfer Bank</option>
            <option value="cod">COD (Bayar di Tempat)</option>
            <option value="kartu">Kartu Kredit/Debit</option>
          </select>
        </div>
      </div>

      <!-- Kolom kanan: Ringkasan Pesanan -->
      <div class="space-y-4">
        <h2 class="text-lg font-semibold">Ringkasan Pesanan</h2>

        <div class="border border-gray-200 rounded-lg divide-y divide-gray-200">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="flex items-center gap-3 p-3"
          >
            <img :src="item.image" class="size-12 object-contain" />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium truncate">{{ item.title }}</p>
              <p class="text-xs text-gray-500">{{ item.quantity }}x ${{ item.price }}</p>
            </div>
            <p class="text-sm font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</p>
          </div>
        </div>

        <div class="border-t border-gray-200 pt-4 space-y-1 text-right">
          <p class="text-sm text-gray-600">
            Total Item: {{ cartStore.totalCount }}
          </p>
          <p class="text-lg font-bold">
            Total: ${{ cartStore.totalPrice.toFixed(2) }}
          </p>
        </div>

        <button
          class="w-full bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          :disabled="cartStore.items.length === 0 || isSubmitting"
          @click="handleCheckout"
        >
          {{ isSubmitting ? 'Memproses...' : 'Bayar Sekarang' }}
        </button>
      </div>
    </div>
  </div>
</template>
