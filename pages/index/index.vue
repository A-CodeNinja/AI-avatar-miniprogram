<template>
  <view class="index-page">
    <!-- 顶部积分条 -->
    <view class="points-bar">
      <view class="points-info" @click="goToPoints">
        <text class="points-icon">💎</text>
        <text class="points-value">{{ displayPoints }}</text>
        <text class="points-label">积分</text>
      </view>
      <button class="signin-btn" @click="handleSignIn" :disabled="isSignedToday">
        {{ isSignedToday ? '已签到' : '每日签到' }}
      </button>
    </view>

    <!-- 上传区域 -->
    <view class="upload-section">
      <view class="upload-card" @click="handleChooseImage">
        <image v-if="appStore.uploadedImage" :src="appStore.uploadedImage" mode="aspectFill" class="upload-image" />
        <view v-else class="upload-placeholder">
          <text class="upload-icon">📷</text>
          <text class="upload-text">点击上传照片</text>
          <text class="upload-hint">支持拍照或相册</text>
        </view>
        <view v-if="appStore.uploadedImage" class="upload-overlay">
          <text class="overlay-text">重新选择</text>
        </view>
      </view>
    </view>

    <!-- 风格选择 -->
    <view class="style-section">
      <view class="section-header">
        <text class="section-title">选择风格</text>
        <text class="section-hint">共{{ styles.length }}款风格可选</text>
      </view>
      <view class="style-grid">
        <view
          v-for="style in styles"
          :key="style.id"
          class="style-card"
          :class="{ active: appStore.selectedStyle === style.id }"
          @click="handleSelectStyle(style.id)"
        >
          <view class="style-icon" :style="{ backgroundColor: style.color }">
            <text>{{ style.icon }}</text>
          </view>
          <view class="style-info">
            <text class="style-name">{{ style.name }}</text>
            <view class="style-cost-badge">
              <text>{{ style.cost }}积分</text>
            </view>
          </view>
          <view v-if="appStore.selectedStyle === style.id" class="selected-badge">
            <text class="selected-icon">✓</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 生成按钮 -->
    <view class="generate-section">
      <button
        class="generate-btn"
        :class="{ disabled: !canGenerate }"
        :disabled="!canGenerate"
        @click="handleGenerate"
      >
        <text class="btn-text">开始生成</text>
        <text class="btn-cost">({{ currentCost }}积分)</text>
      </button>
      <view v-if="!canGenerate" class="hint-text">
        <text>{{ generateHint }}</text>
      </view>
    </view>

    <!-- AI声明 -->
    <view class="ai-notice">
      <text class="notice-icon">⚠️</text>
      <text class="notice-text">AI生成内容仅供参考，请勿用于商业用途</text>
    </view>

    <!-- 底部广告位 -->
    <view class="banner-ad-container">
      <!-- #ifdef MP-WEIXIN -->
      <ad ad-type="banner" ad-intent="ad-intent-string"></ad>
      <!-- #endif -->
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useUserStore, useAppStore } from '@/store/index.js';
import { config } from '@/utils/config.js';

const userStore = useUserStore();
const appStore = useAppStore();

const styles = ref(config.styles);

// 计算属性
const canGenerate = computed(() => {
  return appStore.uploadedImage && appStore.selectedStyle;
});

const currentCost = computed(() => {
  const style = styles.value.find(s => s.id === appStore.selectedStyle);
  return style ? style.cost : 0;
});

const generateHint = computed(() => {
  if (!appStore.uploadedImage) {
    return '请先上传照片';
  }
  if (!appStore.selectedStyle) {
    return '请选择风格';
  }
  return '';
});

const displayPoints = computed(() => {
  return userStore.points || 100;
});

const isSignedToday = computed(() => {
  const today = new Date().toDateString();
  return userStore.dailyCheck?.lastDate === today;
});

// 选择图片
const handleChooseImage = async () => {
  try {
    const res = await uni.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera']
    });

    if (res.tempFilePaths && res.tempFilePaths.length > 0) {
      uni.showLoading({ title: '处理中...' });

      appStore.setUploadedImage(res.tempFilePaths[0]);
      uni.hideLoading();

      uni.showToast({
        title: '图片选择成功',
        icon: 'success',
        duration: 1500
      });
    }
  } catch (error) {
    uni.hideLoading();
    console.error('选择图片失败', error);
    uni.showToast({
      title: '选择失败',
      icon: 'none'
    });
  }
};

// 选择风格
const handleSelectStyle = (styleId) => {
  appStore.setSelectedStyle(styleId);

  uni.showToast({
    title: '已选择',
    icon: 'none',
    duration: 1000
  });
};

// 每日签到
const handleSignIn = async () => {
  if (isSignedToday.value) {
    uni.showToast({
      title: '今日已签到',
      icon: 'none',
      duration: 2000
    });
    return;
  }

  try {
    uni.showLoading({ title: '签到中...' });

    const res = await uniCloud.callFunction({
      name: 'dailySign'
    });

    uni.hideLoading();

    if (res.result && res.result.code === 0) {
      const data = res.result;
      userStore.updatePoints(data.reward);
      userStore.updateDailyCheck({
        lastDate: data.today,
        streak: data.streak,
        totalDays: data.totalDays
      });

      uni.showModal({
        title: '签到成功',
        content: `连续签到${data.streak}天，获得${data.reward}积分`,
        showCancel: false
      });
    } else {
      uni.showToast({
        title: res.result?.msg || '签到失败',
        icon: 'none'
      });
    }
  } catch (error) {
    uni.hideLoading();
    console.error('签到失败', error);
    uni.showToast({
      title: '签到失败',
      icon: 'none'
    });
  }
};

// 开始生成
const handleGenerate = async () => {
  if (!canGenerate.value) return;

  // 检查积分
  if ((userStore.points || 0) < currentCost.value) {
    uni.showModal({
      title: '积分不足',
      content: `生成需要${currentCost.value}积分，是否观看广告获取积分？`,
      confirmText: '观看广告',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          uni.switchTab({
            url: '/pages/points/points'
          });
        }
      }
    });
    return;
  }

  try {
    uni.showLoading({ title: '上传中...' });

    // 上传图片到云存储
    const uploadRes = await uniCloud.uploadFile({
      filePath: appStore.uploadedImage,
      cloudPath: `uploads/${Date.now()}.jpg`
    });

    uni.hideLoading();

    // 跳转到生成页
    uni.navigateTo({
      url: `/pages/generate/generate?fileID=${uploadRes.fileID}&style=${appStore.selectedStyle}`
    });
  } catch (error) {
    uni.hideLoading();
    console.error('上传失败', error);
    uni.showToast({
      title: '上传失败，请重试',
      icon: 'none'
    });
  }
};

// 跳转到积分中心
const goToPoints = () => {
  uni.switchTab({
    url: '/pages/points/points'
  });
};
</script>

<style scoped lang="scss">
.index-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf1 100%);
  padding-bottom: 120rpx;
}

// 顶部积分条
.points-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx 30rpx 20rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.points-info {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.points-icon {
  font-size: 40rpx;
}

.points-value {
  font-size: 48rpx;
  font-weight: bold;
  color: #ffffff;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.points-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
}

.signin-btn {
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
  background: rgba(255, 255, 255, 0.25);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signin-btn[disabled] {
  opacity: 0.5;
  background: rgba(0, 0, 0, 0.2);
}

// 上传区域
.upload-section {
  padding: 40rpx 30rpx;
}

.upload-card {
  position: relative;
  background: #ffffff;
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.15);
  min-height: 400rpx;
}

.upload-image {
  width: 100%;
  height: 400rpx;
  display: block;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  gap: 20rpx;
}

.upload-icon {
  font-size: 100rpx;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #667eea;
}

.upload-hint {
  font-size: 24rpx;
  color: #999999;
}

.upload-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay-text {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: 600;
}

// 风格选择
.style-section {
  padding: 0 30rpx 40rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.section-hint {
  font-size: 24rpx;
  color: #999999;
}

.style-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.style-card {
  position: relative;
  background: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  border: 3rpx solid transparent;
  transition: all 0.3s ease;
}

.style-card.active {
  border-color: #667eea;
  background: linear-gradient(135deg, #f5f7ff 0%, #ffffff 100%);
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.25);
}

.style-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #ffffff;
}

.style-info {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.style-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #333333;
}

.style-cost-badge {
  display: inline-block;
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
  background: rgba(102, 126, 234, 0.1);
}

.style-cost-badge text {
  font-size: 24rpx;
  color: #667eea;
  font-weight: 600;
}

.selected-badge {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  width: 48rpx;
  height: 48rpx;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selected-icon {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: bold;
}

// 生成按钮
.generate-section {
  padding: 0 30rpx 30rpx;
}

.generate-btn {
  width: 100%;
  height: 112rpx;
  border-radius: 56rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  box-shadow: 0 12rpx 32rpx rgba(102, 126, 234, 0.4);
}

.generate-btn.disabled {
  background: linear-gradient(135deg, #cccccc 0%, #bbbbbb 100%);
  box-shadow: none;
}

.btn-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
}

.btn-cost {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
}

.hint-text {
  text-align: center;
  margin-top: 20rpx;
}

.hint-text text {
  font-size: 24rpx;
  color: #ff6b6b;
}

// AI声明
.ai-notice {
  margin: 20rpx 30rpx;
  padding: 20rpx 24rpx;
  background: rgba(255, 193, 7, 0.1);
  border-radius: 12rpx;
  border-left: 4rpx solid #ffc107;
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.notice-icon {
  font-size: 32rpx;
}

.notice-text {
  font-size: 24rpx;
  color: #856404;
  flex: 1;
}

// 广告位
.banner-ad-container {
  margin-top: 30rpx;
  padding: 0 30rpx;
}
</style>
