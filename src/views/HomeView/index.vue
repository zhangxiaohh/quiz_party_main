<!-- 首页(显示排行榜) -->
<template>
  <DefaultLayout>
    <!-- 输入名字的弹窗 -->
    <VModal :show="isModalOpen" @on-close="closeModal">
      <div class="p-8 text-center">
        <h2 class="text-2xl font-bold text-black mb-4">开始测验</h2>
        <p class="text-sm text-gray-600 mb-6 leading-relaxed">请输入姓名，这样就能领取你的称号了哦！</p>

        <input
          v-model="userName"
          type="text"
          class="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg mb-6 transition-colors duration-300 focus:outline-none focus:border-primary placeholder:text-gray-400"
          placeholder="请输入你的名字"
          maxlength="20"
          @keyup.enter="startQuiz"
        />

        <div class="flex gap-3 justify-center">
          <button
            class="px-6 py-3 text-sm font-bold border-0 rounded-lg cursor-pointer transition-all duration-300 bg-primary text-white hover:-translate-y-0.5 hover:shadow-lg"
            @click="startQuiz"
          >
            开始答题
          </button>
          <button
            class="px-6 py-3 text-sm font-bold border-0 rounded-lg cursor-pointer transition-all duration-300 bg-gray-200 text-gray-700 hover:-translate-y-0.5 hover:bg-gray-300 hover:shadow-lg"
            @click="closeModal"
          >
            取消答题
          </button>
        </div>
      </div>
    </VModal>

    <header class="flex p-6 items-center justify-between border-b border-gray-200">
      <span class="font-bold text-black text-base">准备好来一场小测验了吗？</span>
      <button class="font-bold text-white text-sm rounded-lg px-6 py-4 bg-primary" @click="openModal">
        开始新测验
      </button>
    </header>

    <VLeaderboard :leaderboard="leaderboard" class="mt-8" />
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout/index.vue';
import VLeaderboard from '@/components/VLeaderboard/index.vue';
import VModal from '@/components/VModal/index.vue';
import { StorageService } from '@/utils/index';
import '@/assets/styles/index.css';

import { ref, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import type { LeaderboardEntry } from '@/types';

// 定义响应式数据
const leaderboard: Ref<LeaderboardEntry[]> = ref([]);
const isModalOpen: Ref<boolean> = ref(false);
const userName: Ref<string> = ref('');

const router = useRouter();

// 从 localStorage 加载排行榜数据
leaderboard.value = StorageService.getLeaderboard();

// 打开弹窗
const openModal = (): void => {
  //从本地里面直接拿的之前输入的东西
  const savedName = StorageService.getUserName();
  if (savedName) {
    userName.value = savedName;
  }
  isModalOpen.value = true;
};

// 关闭弹窗
const closeModal = (): void => {
  isModalOpen.value = false;
};

// 开始测验
const startQuiz = (): void => {
  const trimmedName = userName.value.trim();

  // 验证名字不能为空
  if (!trimmedName) {
    alert('请输入你的名字！');
    return;
  }

  // 保存用户名到 localStorage
  StorageService.setUserName(trimmedName);

  // 关闭弹窗并跳转到答题页
  isModalOpen.value = false;
  router.push('/quiz');
};
</script>
