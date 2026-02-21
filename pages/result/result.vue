<template>
  <view class="result-page">
    <!-- 顶部成功提示 -->
    <view class="success-header">
      <text class="success-icon">🎉</text>
      <text class="success-title">生成成功！</text>
      <text class="success-subtitle">点击图片可保存到相册</text>
    </view>

    <!-- 结果展示 -->
    <view class="result-section">
      <view class="image-container" @click="previewImage">
        <image
          class="result-image"
          :src="resultUrl"
          mode="aspectFit"
          @load="onImageLoad"
          @error="onImageError"
        />
        <view class="save-hint">
          <text class="hint-icon">💾</text>
          <text class="hint-text">点击保存</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-section">
      <button class="action-btn primary" @click="handleSaveImage">
        <text class="btn-icon">📷</text>
        <text>保存相册</text>
      </button>
      <button class="action-btn secondary" @click="handleSharePoster">
        <text class="btn-icon">🎨</text>
        <text>生成海报</text>
      </button>
      <button class="action-btn tertiary" @click="handleRegenerate">
        <text class="btn-icon">🔄</text>
        <text>重新生成</text>
      </button>
    </view>

    <!-- 分享提示 -->
    <view class="share-tip">
      <text class="tip-icon">💡</text>
      <text class="tip-text">分享给好友可获得15积分奖励</text>
    </view>

    <!-- 底部广告位 -->
    <view class="banner-ad-container">
      <!-- #ifdef MP-WEIXIN -->
      <ad ad-type="banner" :unit-id="config.ad.bannerUnitId"></ad>
      <!-- #endif -->
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAppStore } from '@/store/index.js';
import { config } from '@/utils/config.js';
import { saveImageToPhotosAlbum, previewImage as previewImg } from '@/utils/request.js';

const appStore = useAppStore();

const resultUrl = ref('');
const tempFileURL = ref('');
const isLoading = ref(true);

// 获取页面参数
const pages = getCurrentPages();
const currentPage = pages[pages.length - 1];

onMounted(() => {
  resultUrl.value = currentPage.$page.options.resultUrl || '';
  tempFileURL.value = currentPage.$page.options.tempFileURL || '';

  // 保存生成结果到store
  appStore.setGenerateResult({
    resultUrl: resultUrl.value,
    tempFileURL: tempFileURL.value
  });
});

// 图片加载完成
const onImageLoad = () => {
  isLoading.value = false;
};

// 图片加载失败
const onImageError = () => {
  isLoading.value = false;
  uni.showToast({
    title: '图片加载失败',
    icon: 'none',
    duration: 2000
  });
};

// 预览图片
const previewImage = () => {
  previewImg([tempFileURL.value], 0);
};

// 保存图片到相册
const handleSaveImage = () => {
  if (isLoading.value) {
    uni.showToast({
      title: '请等待图片加载',
      icon: 'none',
      duration: 2000
    });
    return;
  }

  saveImageToPhotosAlbum(tempFileURL.value);
};

// 生成分享海报
const handleSharePoster = () => {
  uni.navigateTo({
    url: `/pages/share/share?resultUrl=${encodeURIComponent(tempFileURL.value)}`
  });
};

// 重新生成
const handleRegenerate = () => {
  uni.navigateBack();
};
</script>

<style scoped lang="scss">
.result-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx 30rpx 120rpx;
}

// 成功头部
.success-header {
  text-align: center;
  margin-bottom: 40rpx;
}

.success-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 16rpx;
  animation: bounce 0.6s ease;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20rpx);
  }
}

.success-title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 12rpx;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.success-subtitle {
  display: block;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
}

// 结果展示
.result-section {
  margin-bottom: 40rpx;
}

.image-container {
  position: relative;
  background: #ffffff;
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
  min-height: 600rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.result-image {
  width: 100%;
  border-radius: 32rpx;
  display: block;
}

.save-hint {
  position: absolute;
  bottom: 30rpx;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
  backdrop-filter: blur(10rpx);
}

.hint-icon {
  font-size: 32rpx;
}

.hint-text {
  font-size: 24rpx;
  color: #ffffff;
}

// 操作按钮
.action-section {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.action-btn {
  height: 100rpx;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: 600;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.2);
}

.action-btn:active {
  transform: scale(0.98);
}

.action-btn.primary {
  background: #ffffff;
  color: #667eea;
}

.action-btn.secondary {
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
}

.action-btn.tertiary {
  background: rgba(255, 255, 255, 0.3);
  color: #ffffff;
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  box-shadow: none;
}

.btn-icon {
  font-size: 36rpx;
}

// 分享提示
.share-tip {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10rpx);
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 30rpx;
}

.tip-icon {
  font-size: 36rpx;
}

.tip-text {
  font-size: 26rpx;
  color: #ffffff;
  flex: 1;
}

// 广告位
.banner-ad-container {
  margin-top: 30rpx;
}
</style>
