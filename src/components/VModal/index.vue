<!-- 这个文件写的是弹窗组件 -->
<template>
  <Transition name="modal">
    <div v-if="show" class="modal-wrapper fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-gray-200/10">
      <div class="rounded-2xl py-12 px-6 bg-white shadow-sm modal-animation">
        <slot />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { toRef, watch, type Ref } from 'vue';
import '@/assets/styles/index.css';

// 定义 props
const props = defineProps<{
  show: boolean;
}>();

// 定义 emits，明确可以触发的事件
const emit = defineEmits<{
  'on-close': [];
}>();

// 将 props.show 转为 ref
const show: Ref<boolean> = toRef(props, 'show');

// 触发关闭事件
const onClose = (): void => {
  emit('on-close');
};

// 点击背景关闭，判断点击的目标是否是遮罩层
const onBackgroundClicked = (e: MouseEvent): void => {
  const modalWrapper = document.querySelector('.modal-wrapper');

  if (e.target === modalWrapper) {
    onClose();
  }
};

// 按下 esc 键关闭弹窗，监听键盘的 ESC 键
const onEscapeKeyClicked = (e: KeyboardEvent): void => {
  if (e.key === 'Escape') {
    onClose();
  }
};

const watchHandler = (canShow: boolean): void => {
  if (canShow) {
    document.addEventListener('keyup', onEscapeKeyClicked);
    document.addEventListener('click', onBackgroundClicked);
  } else {
    document.removeEventListener('keyup', onEscapeKeyClicked);
    document.removeEventListener('click', onBackgroundClicked);
  }
};

watch(show, watchHandler, { immediate: true });
</script>

<style lang="scss" scoped>
// 定义 rem 转换函数，防止 functions.scss 丢失导致报错
@function rem($px) {
  @return $px / 16px * 1rem;
}

// 弹窗动画类
.modal-animation {
  animation: show 0.5s forwards;
}

.modal-enter-active,
.modal-leave-active {
  transition: ease 0.3s all;
}

.modal-enter-from {
  opacity: 0;
}

.modal-leave-to {
  opacity: 0;

  .modal-animation {
    animation: leave 0.5s forwards;
  }
}

@keyframes show {
  from {
    opacity: 0.7;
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
