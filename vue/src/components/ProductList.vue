<script lang="ts" setup>
// -- Props --
// Props adalah data yang dikirim dari parent component (HomeView) ke child component (ProductList).
// defineProps mendefinisikan tipe data yang diterima. Di sini products adalah array dari Product.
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

const props = defineProps<{
  products: Product[]
}>()

// -- Emits --
// Emits adalah event yang dikirim dari child ke parent component.
// digunakan untuk memberi tahu parent bahwa suatu aksi terjadi (misal: tombol beli diklik).
const emit = defineEmits<{
  (e: 'add-to-cart', product: Product): void
}>()

const handleBuy = (product: Product) => {
  emit('add-to-cart', product)
}
</script>

<template>
  <div class="flex gap-4 flex-wrap">
    <div
      class="border border-gray-300 rounded-lg p-2 space-y-2 w-48"
      v-for="item in products"
      :key="item.id"
    >
      <h6 class="font-bold truncate">{{ item.title }}</h6>
      <p class="text-sm text-green-600">${{ item.price }}</p>
      <img :src="item.image" class="size-24 object-contain mx-auto" />
      <button
        class="mt-2 w-full border border-blue-600 text-blue-600 rounded-lg py-1 text-sm hover:bg-blue-600 hover:text-white transition"
        @click="handleBuy(item)"
      >
        Beli
      </button>
    </div>
  </div>
</template>
