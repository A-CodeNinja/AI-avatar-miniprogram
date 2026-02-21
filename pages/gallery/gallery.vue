<template>
  <view class="gallery-page">
    <!-- 顶部Tab切换 -->
    <view class="tabs">
      <view
        class="tab-item"
        :class="{ active: currentTab === 'featured' }"
        @click="switchTab('featured')"
      >
        <text>官方精选</text>
      </view>
      <view
        class="tab-item"
        :class="{ active: currentTab === 'my' }"
        @click="switchTab('my')"
      >
        <text>我的作品</text>
      </view>
    </view>

    <!-- 官方精选 -->
    <view v-if="currentTab === 'featured'" class="content-section">
      <view class="gallery-grid">
        <view
          v-for="(item, index) in featuredImages"
          :key="index"
          class="gallery-item"
          @click="previewImage(item.url, index, featuredImages)"
        >
          <image class="gallery-image" :src="item.url" mode="aspectFill" />
          <view class="gallery-info">
            <text class="gallery-style">{{ item.style }}</text>
          </view>
        </view>
      </view>
      <view v-if="featuredImages.length === 0" class="empty-state">
        <text class="empty-icon">🎨</text>
        <text class="empty-text">暂无精选案例</text>
      </view>
    </view>

    <!-- 我的作品 -->
    <view v-if="currentTab === 'my'" class="content-section">
      <view class="gallery-grid">
        <view
          v-for="(item, index) in myImages"
          :key="item._id"
          class="gallery-item"
          @click="previewImage(item.resultUrl, index, myImages)"
        >
          <image class="gallery-image" :src="item.tempFileURL || item.resultUrl" mode="aspectFill" />
          <view class="gallery-info">
            <text class="gallery-style">{{ item.styleName }}</text>
            <text class="gallery-time">{{ formatTime(item.createTime) }}</text>
          </view>
          <view class="gallery-actions" @click.stop="showActions(item)">
            <text class="action-icon">⋯</text>
          </view>
        </view>
      </view>
      <view v-if="myImages.length === 0" class="empty-state">
        <text class="empty-icon">📷</text>
        <text class="empty-text">您还没有作品</text>
        <text class="empty-hint">快去生成您的专属头像吧</text>
        <button class="create-btn" @click="goToCreate">立即生成</button>
      </view>
      <view v-if="loading" class="loading-more">
        <text>加载中...</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { formatRelativeTime } from '@/utils/format.js';

const currentTab = ref('featured');
const featuredImages = ref([]);
const myImages = ref([]);
const loading = ref(false);

// 官方精选数据（示例）
const loadFeaturedImages = () => {
  featuredImages.value = [
    // 实际使用时从数据库加载或配置文件加载
  ];
};

// 加载我的作品
const loadMyImages = async () => {
  try {
    loading.value = true;
    const currentUser = uniCloud.getCurrentUserInfo();
    if (!currentUser || !currentUser.uid) {
      console.log('用户未登录，跳过加载作品');
      return;
    }
    
    const db = uniCloud.database();
    const res = await db.collection('images')
      .where({ openid: currentUser.uid })
      .orderBy('createTime', 'desc')
      .limit(20)
      .get();

    if (res && res.data) {
      myImages.value = res.data.map(item => ({
        ...item,
        styleName: getStyleName(item.styleType)
      }));
    }
  } catch (error) {
    console.error('加载作品失败', error);
  } finally {
    loading.value = false;
  }
};

// 获取风格名称
const getStyleName = (styleType) => {
  const styleMap = {
    anime: '动漫风格',
    realistic: '写实风格',
    cartoon3d: '3D卡通',
    sketch: '素描风格',
    watercolor: '水彩风格',
    pixel: '像素风格',
    oil: '油画风格',
    cyberpunk: '赛博朋克'
  };
  return styleMap[styleType] || '未知风格';
};

// 格式化时间
const formatTime = (timestamp) => {
  return formatRelativeTime(timestamp);
};

// 切换Tab
const switchTab = (tab) => {
  currentTab.value = tab;
  if (tab === 'my' && myImages.value.length === 0) {
    loadMyImages();
  }
};

// 预览图片
const previewImage = (url, current, list) => {
  const urls = list.map(item => item.url || item.tempFileURL || item.resultUrl);
  uni.previewImage({
    urls: urls,
    current: current
  });
};

// 显示操作菜单
const showActions = (item) => {
  uni.showActionSheet({
    itemList: ['保存到相册', '删除'],
    success: (res) => {
      if (res.tapIndex === 0) {
        saveToAlbum(item);
      } else if (res.tapIndex === 1) {
        deleteImage(item);
      }
    }
  });
};

// 保存到相册
const saveToAlbum = async (item) => {
  try {
    uni.saveImageToPhotosAlbum({
      filePath: item.tempFileURL || item.resultUrl,
      success: () => {
        uni.showToast({
          title: '保存成功',
          icon: 'success'
        });
      },
      fail: () => {
        uni.showToast({
          title: '保存失败',
          icon: 'none'
        });
      }
    });
  } catch (error) {
    console.error('保存失败', error);
  }
};

// 删除图片
const deleteImage = async (item) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除这个作品吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          await uniCloud.database().collection('images').doc(item._id).remove();
          myImages.value = myImages.value.filter(img => img._id !== item._id);
          uni.showToast({
            title: '删除成功',
            icon: 'success'
          });
        } catch (error) {
          console.error('删除失败', error);
          uni.showToast({
            title: '删除失败',
            icon: 'none'
          });
        }
      }
    }
  });
};

// 跳转到生成页面
const goToCreate = () => {
  uni.switchTab({
    url: '/pages/index/index'
  });
};

onMounted(() => {
  loadFeaturedImages();
});
</script>

<style scoped lang="scss">
.gallery-page {
  min-height: 100vh;
  background: #f5f7fa;
}

// Tab切换
.tabs {
  display: flex;
  background: #ffffff;
  padding: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 16rpx;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #666666;
  transition: all 0.3s ease;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  font-weight: 600;
}

// 内容区域
.content-section {
  padding: 20rpx;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
}

.gallery-item {
  position: relative;
  background: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.gallery-image {
  width: 100%;
  height: 320rpx;
  display: block;
}

.gallery-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  padding: 40rpx 16rpx 16rpx;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.gallery-style {
  font-size: 24rpx;
  color: #ffffff;
  font-weight: 600;
}

.gallery-time {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.gallery-actions {
  position: absolute;
  top: 12rpx;
  right: 12rpx;
  width: 48rpx;
  height: 48rpx;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10rpx);
}

.action-icon {
  font-size: 32rpx;
  color: #ffffff;
}

// 空状态
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 40rpx;
  text-align: center;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #333333;
  margin-bottom: 16rpx;
}

.empty-hint {
  font-size: 24rpx;
  color: #999999;
  margin-bottom: 40rpx;
}

.create-btn {
  padding: 24rpx 64rpx;
  border-radius: 48rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 600;
  border: none;
}

// 加载更多
.loading-more {
  text-align: center;
  padding: 40rpx;
  font-size: 24rpx;
  color: #999999;
}
</style>
