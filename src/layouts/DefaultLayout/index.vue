<template>
  <main class="px-32 py-16 max-[425px]:p-8">
    <slot />
  </main>
</template>

<script setup lang="ts">
// 布局组件，只使用 slot，不需要任何逻辑
import '@/assets/styles/index.css';
</script>

