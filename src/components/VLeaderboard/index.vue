<!-- 这个是排行榜组件 -->
<template>
  <section id="leaderboard" class="p-6">
    <h2 class="text-2xl font-bold">排行榜</h2>
    <div v-if="leaderboard.length" class="mt-12 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <template v-for="(leader, index) in leaderboard" :key="index">
        <div class="flex items-center flex-col rounded-2xl py-8 px-16 bg-white border-2 border-primary">
          <div class="overflow-hidden w-32 h-32 rounded-full border-[3px] border-primary">
            <img :src="leader.image" :alt="leader.name" class="w-full h-full object-cover" />
          </div>

          <div class="flex flex-col items-center mt-4 gap-2">
            <span class="text-xl font-bold text-primary">{{ leader.userName }}</span>
            <span class="text-sm text-gray-600">获得称号：{{ leader.name }}</span>
          </div>
          <span class="font-bold text-xl mt-4">{{ leader.score }} 分</span>
        </div>
      </template>
    </div>

    <div v-else class="mt-4">
      <span>暂无评分记录...</span>
    </div>
  </section>
</template>

<script setup lang="ts">
// 引入全局样式文件 (包含 Tailwind CSS)
import '@/assets/styles/index.css';
import type { LeaderboardEntry } from '@/types'

// 使用 defineProps 定义 props，支持泛型类型
// 不需要再 return，leaderboard 自动可用
defineProps<{
  leaderboard: LeaderboardEntry[];
}>();
</script>
