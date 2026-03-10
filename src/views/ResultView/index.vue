<!-- 结果页(显示分数和角色) -->
<template>
  <VModal :show="isModalOpen" @on-close="closeModal">
    <div v-if="character" class="flex items-center flex-col">
      <div class="overflow-hidden w-32 h-32 rounded-full relative border-[3px] border-primary">
        <img :src="character.image" :alt="character.name" class="absolute top-0 left-0 w-full h-full object-cover" />
      </div>

      <span class="font-bold text-black text-2xl mt-8">{{ character.name }}</span>

      <p class="text-center text-gray-custom mt-6">
        您成功获得了角色 <span class="font-bold text-black">«{{ character.name }}»</span>！
        {{ character.summary }}
      </p>
    </div>

    <button
      class="w-full border-0 outline-none cursor-pointer font-bold text-white text-sm mt-12 rounded-lg px-6 py-4 bg-primary border border-primary"
      @click="onCharacterSubmited"
    >
      接受角色
    </button>
  </VModal>

  <DefaultLayout class="flex min-h-screen items-center flex-col justify-center">
    <h1 class="font-bold text-black text-[28px]">结束了！</h1>
    <span class="text-gray-custom mt-4">恭喜！您在本次测验中获得了 {{ score }} 分！</span>

    <div class="mt-14">
      <button
        class="border-0 outline-none cursor-pointer font-bold text-white text-sm rounded-lg px-6 py-4 bg-primary border border-primary"
        @click="openModal"
      >
        查看结果
      </button>
      <RouterLink to="/quiz" class="font-bold text-sm text-primary ml-4 rounded-lg px-6 py-4 border border-primary">
        重试
      </RouterLink>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import VModal from '@/components/VModal/index.vue';
import DefaultLayout from '@/layouts/DefaultLayout/index.vue';
import { StorageService } from '@/utils/index';

// API
import { getCharacters } from '@/api';

import { ref, computed, onBeforeMount, type Ref, type ComputedRef } from 'vue';
import { useRouter } from 'vue-router';
import type { Character, LeaderboardEntry } from '@/types';

// 响应式状态
const score: Ref<number> = ref(0);
const isModalOpen: Ref<boolean> = ref(false);
const characters: Ref<Character[]> = ref([]); // 从 API 获取的角色列表

const router = useRouter();

// 计算属性
const character: ComputedRef<Character | undefined> = computed(() => {
  return characters.value.find((c) => score.value >= c.minimumScore);
});

// 生命周期钩子
onBeforeMount(async () => {
  score.value = StorageService.getScore();

  // 加载角色数据
  try {
    characters.value = await getCharacters();
  } catch (error) {
    alert('加载角色数据失败，请检查网络连接');
  }
});

//   方法
const openModal = (): void => {
  isModalOpen.value = true;
};

const closeModal = (): void => {
  isModalOpen.value = false;
};

const updateLeaderboard = (newEntry: LeaderboardEntry): void => {
  StorageService.addToLeaderboard(newEntry);
};

const onCharacterSubmited = (): void => {
  if (character.value) {
    // 从 localStorage 获取用户名
    const userName = StorageService.getUserName() || '匿名玩家';

    updateLeaderboard({
      userName: userName, // 添加用户名
      image: character.value.image,
      name: character.value.name,
      score: score.value,
    });
  }

  isModalOpen.value = false;
  router.push('/');
};
</script>
