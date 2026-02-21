<template>
  <view class="points-page">
    <!-- 顶部积分卡片 -->
    <view class="points-header">
      <text class="points-label">我的积分</text>
      <text class="points-value">{{ userStore.points || 100 }}</text>
      <view class="points-info">
        <view class="info-item">
          <text class="info-label">已连续签到</text>
          <text class="info-value">{{ userStore.dailyCheck?.streak || 0 }}天</text>
        </view>
        <view class="info-divider"></view>
        <view class="info-item">
          <text class="info-label">累计签到</text>
          <text class="info-value">{{ userStore.dailyCheck?.totalDays || 0 }}天</text>
        </view>
      </view>
    </view>

    <!-- 获取积分方式 -->
    <view class="points-ways">
      <text class="section-title">获取积分</text>

      <view class="way-item" @click="handleSignIn">
        <view class="way-icon signin">📅</view>
        <view class="way-info">
          <text class="way-title">每日签到</text>
          <text class="way-desc">连续签到7天最高可得40积分</text>
        </view>
        <view class="way-reward">
          <text class="reward-value">+10~40</text>
          <text class="reward-label">积分</text>
        </view>
      </view>

      <view class="way-item" @click="handleWatchAd">
        <view class="way-icon ad">📺</view>
        <view class="way-info">
          <text class="way-title">观看广告</text>
          <text class="way-desc">完整观看视频可获得20积分</text>
        </view>
        <view class="way-reward">
          <text class="reward-value">+20</text>
          <text class="reward-label">积分</text>
        </view>
      </view>

      <view class="way-item" @click="handleShare">
        <view class="way-icon share">🎁</view>
        <view class="way-info">
          <text class="way-title">分享好友</text>
          <text class="way-desc">分享小程序给好友可获得15积分</text>
        </view>
        <view class="way-reward">
          <text class="reward-value">+15</text>
          <text class="reward-label">积分</text>
        </view>
      </view>
    </view>

    <!-- 积分明细 -->
    <view class="points-history">
      <view class="section-header">
        <text class="section-title">积分明细</text>
      </view>

      <view class="history-list" v-if="historyList.length > 0">
        <view v-for="item in historyList" :key="item._id" class="history-item">
          <view class="history-info">
            <text class="history-desc">{{ item.desc }}</text>
            <text class="history-time">{{ formatTime(item.createTime) }}</text>
          </view>
          <text
            class="history-change"
            :class="{ positive: item.change > 0, negative: item.change < 0 }"
          >
            {{ item.change > 0 ? '+' : '' }}{{ item.change }}
          </text>
        </view>
      </view>

      <view v-else class="empty-state">
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无积分明细</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { useUserStore } from '@/store/index.js';

const userStore = useUserStore();
const historyList = ref([]);

// 格式化时间
const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = Date.now();
  const diff = now - timestamp;

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) {
    return '刚刚';
  } else if (diff < hour) {
    return Math.floor(diff / minute) + '分钟前';
  } else if (diff < day) {
    return Math.floor(diff / hour) + '小时前';
  } else {
    return date.getMonth() + 1 + '月' + date.getDate() + '日';
  }
};

// 签到
const handleSignIn = async () => {
  try {
    uni.showLoading({ title: '签到中...' });

    const res = await uniCloud.callFunction({
      name: 'dailySign'
    });

    uni.hideLoading();

    if (res.result && res.result.code === 0) {
      userStore.updatePoints(res.result.reward);
      userStore.updateDailyCheck({
        lastDate: res.result.today,
        streak: res.result.streak,
        totalDays: res.result.totalDays
      });

      uni.showModal({
        title: '签到成功',
        content: `连续签到${res.result.streak}天，获得${res.result.reward}积分`,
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

// 观看广告
const handleWatchAd = async () => {
  uni.showToast({
    title: '广告功能开发中',
    icon: 'none'
  });
};

// 分享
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

// 分享配置
uni.onShareAppMessage(() => {
  return {
    title: 'AI头像生成神器,快来试试!',
    path: '/pages/index/index',
    imageUrl: '/static/logo.png'
  };
});
</script>

<style scoped lang="scss">
.points-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 30rpx;
}

// 积分头部
.points-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 24rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
}

.points-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
  display: block;
  margin-bottom: 16rpx;
}

.points-value {
  font-size: 88rpx;
  font-weight: bold;
  color: #ffffff;
  text-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
  display: block;
  margin-bottom: 30rpx;
}

.points-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10rpx);
  border-radius: 16rpx;
  padding: 20rpx;
}

.info-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.info-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
}

.info-value {
  font-size: 32rpx;
  font-weight: bold;
  color: #ffffff;
}

.info-divider {
  width: 2rpx;
  height: 40rpx;
  background: rgba(255, 255, 255, 0.3);
}

// 获取积分方式
.points-ways {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  display: block;
  margin-bottom: 24rpx;
}

.way-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 24rpx;
  background: #f8f9fa;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  transition: all 0.3s ease;
}

.way-item:active {
  transform: scale(0.98);
  background: #f0f1f2;
}

.way-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  flex-shrink: 0;
}

.way-icon.signin {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.way-icon.ad {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.way-icon.share {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.way-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.way-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333333;
}

.way-desc {
  font-size: 24rpx;
  color: #999999;
}

.way-reward {
  text-align: center;
  flex-shrink: 0;
}

.reward-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #667eea;
  display: block;
}

.reward-label {
  font-size: 20rpx;
  color: #999999;
}

// 积分明细
.points-history {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.history-list {
  max-height: 600rpx;
  overflow-y: auto;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.history-item:last-child {
  border-bottom: none;
}

.history-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.history-desc {
  font-size: 28rpx;
  color: #333333;
}

.history-time {
  font-size: 24rpx;
  color: #999999;
}

.history-change {
  font-size: 32rpx;
  font-weight: bold;
  color: #999999;
}

.history-change.positive {
  color: #4facfe;
}

.history-change.negative {
  color: #f5576c;
}

// 空状态
.empty-state {
  text-align: center;
  padding: 80rpx 0;
}

.empty-icon {
  font-size: 100rpx;
  display: block;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}
</style>
