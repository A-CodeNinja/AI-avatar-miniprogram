<template>
  <view class="mine-page">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-avatar">
        <text class="avatar-placeholder">👤</text>
      </view>
      <view class="user-info">
        <text class="user-name">微信用户</text>
        <text class="user-id">ID: {{ userId }}</text>
      </view>
      <view class="points-badge">
        <text class="points-icon">💎</text>
        <text class="points-value">{{ userStore.points || 100 }}</text>
        <text class="points-label">积分</text>
      </view>
    </view>

    <!-- 生成统计 -->
    <view class="stats-section">
      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-value">{{ userStore.totalGenerate || 0 }}</text>
          <text class="stat-label">总生成次数</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ userStore.dailyGenerate || 0 }}</text>
          <text class="stat-label">今日生成</text>
        </view>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-section">
      <view class="menu-item" @click="goToGallery">
        <text class="menu-icon">🖼️</text>
        <text class="menu-text">我的作品</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="goToPoints">
        <text class="menu-icon">💎</text>
        <text class="menu-text">积分中心</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="handleShare">
        <text class="menu-icon">🎁</text>
        <text class="menu-text">分享给好友</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 帮助与反馈 -->
    <view class="menu-section">
      <view class="menu-item" @click="contactCustomer">
        <text class="menu-icon">💬</text>
        <text class="menu-text">客服反馈</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="showAbout">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于我们</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 法律声明 -->
    <view class="menu-section">
      <view class="menu-item" @click="goToPrivacy">
        <text class="menu-icon">📄</text>
        <text class="menu-text">隐私政策</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="goToAgreement">
        <text class="menu-icon">📝</text>
        <text class="menu-text">用户协议</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 版本信息 -->
    <view class="version-info">
      <text>AI头像生成器 v1.0.0</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { useUserStore } from '@/store/index.js';

const userStore = useUserStore();
const userId = ref('加载中...');

// 获取用户ID
const getUserId = () => {
  try {
    const currentUser = uniCloud.getCurrentUserInfo();
    if (currentUser && currentUser.uid) {
      userId.value = currentUser.uid.substring(0, 8) + '...';
    } else {
      userId.value = '未知ID';
    }
  } catch (error) {
    console.error('获取用户ID失败', error);
    userId.value = '未知ID';
  }
};

// 跳转到头像墙
const goToGallery = () => {
  uni.switchTab({
    url: '/pages/gallery/gallery'
  });
};

// 跳转到积分中心
const goToPoints = () => {
  uni.switchTab({
    url: '/pages/points/points'
  });
};

// 分享给好友
const handleShare = () => {
  uni.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline']
  });

  uni.showToast({
    title: '请点击右上角分享',
    icon: 'none',
    duration: 2000
  });
};

// 客服反馈
const contactCustomer = () => {
  uni.showModal({
    title: '客服反馈',
    content: '如有问题，请添加客服微信：xxx\n或发送邮件至：xxx@example.com',
    showCancel: false
  });
};

// 关于我们
const showAbout = () => {
  uni.showModal({
    title: '关于我们',
    content: 'AI头像生成器是一款基于人工智能的头像生成工具，支持多种风格转换，让您轻松拥有专属头像。\n\n版本：v1.0.0',
    showCancel: false
  });
};

// 隐私政策
const goToPrivacy = () => {
  uni.navigateTo({
    url: '/pages/privacy/privacy'
  });
};

// 用户协议
const goToAgreement = () => {
  uni.navigateTo({
    url: '/pages/agreement/agreement'
  });
};

// 分享配置
uni.onShareAppMessage(() => {
  return {
    title: 'AI头像生成神器,快来试试!',
    path: '/pages/index/index',
    imageUrl: '/static/logo.png'
  };
});

// 初始化
getUserId();
</script>

<style scoped lang="scss">
.mine-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 40rpx;
}

// 用户卡片
.user-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 30rpx;
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 20rpx;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-placeholder {
  font-size: 60rpx;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.user-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #ffffff;
}

.user-id {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.points-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rpx;
  padding: 16rpx 24rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
  backdrop-filter: blur(10rpx);
}

.points-icon {
  font-size: 32rpx;
}

.points-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
}

.points-label {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.9);
}

// 统计卡片
.stats-section {
  padding: 0 30rpx 20rpx;
}

.stats-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.stat-value {
  font-size: 48rpx;
  font-weight: bold;
  color: #667eea;
}

.stat-label {
  font-size: 24rpx;
  color: #999999;
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background: #f0f0f0;
}

// 菜单列表
.menu-section {
  background: #ffffff;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: background-color 0.3s ease;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background-color: #f8f9fa;
}

.menu-icon {
  font-size: 40rpx;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}

.menu-arrow {
  font-size: 40rpx;
  color: #cccccc;
}

// 版本信息
.version-info {
  text-align: center;
  padding: 40rpx;
  font-size: 24rpx;
  color: #999999;
}
</style>
