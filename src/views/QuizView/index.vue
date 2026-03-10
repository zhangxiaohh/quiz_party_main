<!-- 答题页 -->
<template>
  <!-- 答题结果的提示，带渐入渐出动画，使用vue内置的过渡动画组件 -->
  <Transition name="fade">
    <div
      v-if="statuses[step]"
      class="fixed inset-0 z-10 w-full h-full flex items-center justify-center text-center backdrop-blur-lg"
      :class="{
        'text-green bg-[rgba(79,119,45,0.2)]': statuses[step] === 'win',
        'text-red bg-[rgba(229,56,59,0.2)]': statuses[step] === 'lose',
        'text-gray-400 bg-[rgba(211,211,211,0.2)]': statuses[step] === 'timeout',
      }"
    >
      <span class="status__text font-black text-[80px] max-sm:text-[48px]">{{ statusText }}</span>
    </div>
  </Transition>

  <!-- 抽离页面的通用布局结构，不用每个页面都重复写头部/底部代码 -->
  <DefaultLayout class="flex min-h-screen flex-col">
    <!-- 加载状态 -->
    <div v-if="loading" class="flex items-center justify-center h-full">
      <span>正在加载题目...</span>
    </div>

    <!-- 题目内容 -->
    <template v-else-if="quiz">
      <!-- 倒计时进度条 -->
      <div class="fixed top-0 right-0 h-1 bg-primary" :style="`width: ${width}%`"></div>

      <!-- 当前答题步骤对应的题目名称/内容 -->
      <h1 class="font-bold text-black text-[44px] max-2xl:text-[28px] max-sm:text-[20px]">{{ quiz.title }}</h1>

      <!-- 答题选项 -->
      <div class="flex flex-wrap justify-center mt-32 max-2xl:mt-20 [counter-reset:quiz]">
        <template v-for="answer in answers" :key="answer.id">
          <div
            class="quiz-item group relative flex items-center basis-[600px] h-[136px] py-10 px-6 bg-white border-2 border-[#e5383b16] rounded cursor-pointer transition-all duration-300 text-black text-xl hover:border-[#e5383b48] even:mt-10 even:ml-12 max-2xl:basis-[491px] max-sm:mt-0 max-sm:first:mt-0 max-sm:[&:not(:first-child)]:mt-10 max-sm:even:ml-0 [counter-increment:quiz]"
            @click="checkAnswer(answer.id)"
          >
            <span class="quiz__title">{{ answer.title }}</span>
          </div>
        </template>
      </div>

      <!-- 答题进度指示器 -->
      <div class="flex justify-center mt-auto max-sm:mt-12">
        <template v-for="counter in quizzes.length" :key="counter">
          <span :class="counterClasses(counter - 1)" />
        </template>
      </div>
    </template>
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout/index.vue';
import '@/assets/styles/index.css';

// API
import { getQuizzes } from '@/api';

// utils
import { shuffleArray, StorageService } from '@/utils/index';

import { ref, computed, watch, onMounted, type Ref, type ComputedRef } from 'vue';
import { useRouter } from 'vue-router';
import type { Quiz, QuizAnswer, QuizStatus } from '@/types';

// 响应式状态
const step: Ref<number> = ref(0);
const width: Ref<number> = ref(100);
const timer: Ref<number | null> = ref(null);
const statuses: Ref<QuizStatus[]> = ref([]);
const quizzesList: Ref<Quiz[]> = ref([]); // 从 API 获取的题目列表
const loading: Ref<boolean> = ref(true); // 加载状态

const router = useRouter();

// 计算属性
const quizzes: ComputedRef<Quiz[]> = computed(() => {
  return shuffleArray([...quizzesList.value]); // 使用副本避免修改原数组
});

const quiz: ComputedRef<Quiz | undefined> = computed(() => {
  return quizzes.value[step.value];
});

const answers: ComputedRef<QuizAnswer[]> = computed(() => {
  if (!quiz.value) return [];
  return shuffleArray([...quiz.value.items]); // 使用副本
});

const statusText: ComputedRef<string> = computed(() => {
  if (statuses.value[step.value] === 'timeout') {
    return '时间到了！';
  }

  if (!quiz.value) return '';
  return statuses.value[step.value] === 'win' ? quiz.value.response.win : quiz.value.response.lose;
});

// 方法
const stopTimer = (): void => {
  if (timer.value !== null) {
    clearTimeout(timer.value);
    timer.value = null;
  }
};

const startTimer = (): void => {
  if (width.value <= 0) {
    return stopTimer();
  }

  width.value -= 1;
  timer.value = window.setTimeout(startTimer, 100);
};

//计算最终的分数
const calculateScore = (): number => {
  let score = 0;

  for (const status of statuses.value) {
    if (status === 'win') score += 100;
  }

  const timeLeft: number = width.value / 10;
  const finalScore: number = Math.floor(score * timeLeft);

  return finalScore;
};

//3s之后进入下一题
const changeStep = (): void => {
  setTimeout(() => {
    width.value = 100;

    // Check if next step is available or not
    if (step.value + 1 > quizzes.value.length - 1) {
      StorageService.setScore(calculateScore());

      return router.push('/result');
    }

    step.value += 1;

    startTimer();
  }, 3000);
};

const onWin = (): void => {
  statuses.value[step.value] = 'win';
};

const onLose = (): void => {
  statuses.value[step.value] = 'lose';
};

const onTimeout = (): void => {
  statuses.value[step.value] = 'timeout';
};

const checkAnswer = (answerId: number): void => {
  stopTimer();

  if (quiz.value) {
    quiz.value.correctAnswer === answerId ? onWin() : onLose();
  }

  changeStep();
};

const counterClasses = (counter: number): string => {
  const base = 'h-6 border-2 border-primary mr-4 last:mr-0';
  if (statuses.value[counter]) {
    const statusMap = {
      timeout: 'w-6 rounded-full bg-gray-200',
      lose: 'w-6 rounded-full bg-red',
      win: 'w-6 rounded-full bg-green',
    };
    return `${base} ${statusMap[statuses.value[counter] as keyof typeof statusMap]}`;
  }

  return counter === step.value ? `${base} w-12 rounded-[24px] bg-[#e5383b16]` : `${base} w-6 rounded-full`;
};

// 从 API 加载题目
const loadQuizzes = async (): Promise<void> => {
  try {
    loading.value = true;
    console.log('🔄 正在加载题目...');

    quizzesList.value = await getQuizzes();

    console.log('✅ 题目加载成功:', quizzesList.value.length, '道题');
    loading.value = false;

    // 加载完成后开始计时
    startTimer();
  } catch (error) {
    console.error('❌ 加载题目失败:', error);
    loading.value = false;

    // 加载失败时提示用户
    alert('加载题目失败，请检查网络连接或 API 配置');
  }
};

// 监听器
watch(width, (value: number) => {
  if (value <= 0) {
    onTimeout();
    changeStep();
  }
});

// 生命周期钩子
onMounted(() => {
  loadQuizzes();
});
</script>

<style lang="scss" scoped>
@function rem($px) {
  @return $px / 16px * 1rem;
}

.status__text {
  animation: show 0.5s forwards;
}

.quiz-item::before {
  display: flex;
  top: rem(-24px);
  font-weight: 700;
  width: rem(48px);
  left: rem(-24px);
  height: rem(48px);
  border-radius: 50%;
  position: absolute;
  color: var(--black);
  align-items: center;
  font-size: rem(28px);
  content: counter(quiz);
  justify-content: center;
  background-color: var(--white);
  border: 3px solid var(--primary);
}

.fade-enter-active,
.fade-leave-active {
  transition: ease 0.3s all;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;

  .status__text {
    animation: leave 0.5s forwards;
  }
}

@keyframes show {
  from {
    opacity: 0;
    margin-top: rem(-160px);
  }

  to {
    opacity: 1;
    margin-top: 0;
  }
}

@keyframes leave {
  from {
    opacity: 1;
    margin-top: 0;
  }

  to {
    opacity: 0;
    margin-top: rem(-160px);
  }
}
</style>
