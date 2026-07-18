<template>
  <header class="p-8 bg-gray-300">
    <nav class="flex gap-8">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">Cart(0)</RouterLink>
    </nav>
  </header>
</template>

<script lang="ts" setup>
import { RouterLink } from 'vue-router'
</script>
