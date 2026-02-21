<template>
  <view class="generate-page">
    <view class="generate-container">
      <!-- 顶部提示 -->
      <view class="header-section">
        <text class="title">AI正在生成您的头像</text>
        <text class="subtitle">请稍候，大约需要10-30秒</text>
      </view>

      <!-- 进度动画 -->
      <view class="progress-section">
        <view class="progress-circle">
          <view class="progress-ring">
            <view class="progress-ring-inner" :style="{ width: progress + '%' }"></view>
          </view>
          <view class="progress-content">
            <text class="progress-text">{{ progress }}%</text>
            <text class="progress-label">生成中</text>
          </view>
        </view>

        <view class="progress-tips">
          <view class="tip-item" :class="{ active: progress >= 20 }">
            <text class="tip-icon">📷</text>
            <text class="tip-text">分析图片</text>
          </view>
          <view class="tip-item" :class="{ active: progress >= 40 }">
            <text class="tip-icon">🎨</text>
            <text class="tip-text">应用风格</text>
          </view>
          <view class="tip-item" :class="{ active: progress >= 60 }">
            <text class="tip-icon">✨</text>
            <text class="tip-text">AI生成</text>
          </view>
          <view class="tip-item" :class="{ active: progress >= 80 }">
            <text class="tip-icon">🖼️</text>
            <text class="tip-text">优化细节</text>
          </view>
        </view>
      </view>

      <!-- 当前风格展示 -->
      <view class="style-preview">
        <text class="preview-label">正在生成：</text>
        <view class="preview-card">
          <text class="preview-icon">{{ selectedStyle.icon }}</text>
          <text class="preview-name">{{ selectedStyle.name }}</text>
        </view>
      </view>

      <!-- 取消按钮 -->
      <view class="action-section">
        <button class="cancel-btn" @click="handleCancel">
          取消生成
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useUserStore, useAppStore } from '@/store/index.js';
import { config } from '@/utils/config.js';
import { callCloudFunction } from '@/utils/request.js';

const userStore = useUserStore();
const appStore = useAppStore();

const progress = ref(0);
const fileID = ref('');
const styleType = ref('');
let timer = null;
let generateTask = null;

// 选中的风格
const selectedStyle = computed(() => {
  return config.styles.find(s => s.id === styleType.value) || config.styles[0];
});

// 生命周期
onMounted(() => {
  // 获取页面参数
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  fileID.value = currentPage.$page.options.fileID || '';
  styleType.value = currentPage.$page.options.style || '';

  // 开始生成进度动画
  startProgress();

  // 调用AI生成
  startGenerate();
});

onUnmounted(() => {
  clearInterval(timer);
});

// 进度动画
const startProgress = () => {
  let current = 0;
  timer = setInterval(() => {
    current += Math.random() * 15 + 5;
    if (current >= 95) {
      current = 95;
      clearInterval(timer);
    }
    progress.value = Math.floor(current);
  }, 800);
};

// 调用云函数生成
const startGenerate = async () => {
  try {
    const res = await callCloudFunction('generateAvatar', {
      fileID: fileID.value,
      styleType: styleType.value
    });

    if (res.code === 0) {
      // 生成成功
      clearInterval(timer);
      progress.value = 100;

      // 更新用户信息
      userStore.updatePoints(-selectedStyle.value.cost);
      userStore.updateGenerateCount(1);

      // 延迟跳转
      setTimeout(() => {
        uni.redirectTo({
          url: `/pages/result/result?resultUrl=${res.resultUrl}&tempFileURL=${res.tempFileURL}`
        });
      }, 500);
    } else {
      // 生成失败
      clearInterval(timer);
      handleGenerateFailed(res.msg);
    }
  } catch (error) {
    console.error('生成失败', error);
    clearInterval(timer);
    handleGenerateFailed('生成失败，请重试');
  }
};

// 生成失败处理
const handleGenerateFailed = (msg) => {
  uni.showModal({
    title: '生成失败',
    content: msg || '系统繁忙，请稍后重试',
    showCancel: false,
    confirmText: '返回',
    success: () => {
      uni.navigateBack();
    }
  });
};

// 取消生成
const handleCancel = () => {
  uni.showModal({
    title: '提示',
    content: '确定要取消生成吗？',
    success: (res) => {
      if (res.confirm) {
        clearInterval(timer);
        uni.navigateBack();
      }
    }
  });
};
</script>

<style scoped lang="scss">
.generate-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.generate-container {
  width: 100%;
  max-width: 600rpx;
}

// 头部
.header-section {
  text-align: center;
  margin-bottom: 60rpx;
}

.title {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 16rpx;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.subtitle {
  display: block;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
}

// 进度圆环
.progress-section {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10rpx);
  border-radius: 32rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
}

.progress-circle {
  position: relative;
  width: 320rpx;
  height: 320rpx;
  margin: 0 auto 40rpx;
}

.progress-ring {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.progress-ring-inner {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.progress-content {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
  z-index: 1;
}

.progress-text {
  font-size: 72rpx;
  font-weight: bold;
  color: #ffffff;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.3);
}

.progress-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
}

// 进度提示
.progress-tips {
  display: flex;
  justify-content: space-between;
  gap: 10rpx;
}

.tip-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
  padding: 20rpx 10rpx;
  border-radius: 16rpx;
  background: rgba(255, 255, 255, 0.1);
  opacity: 0.5;
  transition: all 0.3s ease;
}

.tip-item.active {
  opacity: 1;
  background: rgba(255, 255, 255, 0.25);
}

.tip-icon {
  font-size: 48rpx;
}

.tip-text {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.9);
}

// 风格预览
.style-preview {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10rpx);
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.preview-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
}

.preview-card {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
}

.preview-icon {
  font-size: 48rpx;
}

.preview-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
}

// 操作按钮
.action-section {
  display: flex;
  justify-content: center;
}

.cancel-btn {
  padding: 24rpx 64rpx;
  border-radius: 48rpx;
  background: rgba(255, 255, 255, 0.2);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 600;
}

.cancel-btn:active {
  opacity: 0.8;
  transform: scale(0.95);
}
</style>
