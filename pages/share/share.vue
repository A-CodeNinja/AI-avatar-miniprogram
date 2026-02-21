<template>
  <view class="share-page">
    <view class="poster-container">
      <!-- Canvas绘制海报 -->
      <canvas canvas-id="sharePoster" class="poster-canvas"></canvas>
      
      <!-- 预览图片 -->
      <image v-if="posterImage" :src="posterImage" mode="widthFix" class="poster-preview" />
    </view>

    <!-- 操作按钮 -->
    <view class="action-buttons">
      <button class="action-btn primary" @click="savePoster" :disabled="!posterImage">
        <text class="btn-icon">💾</text>
        <text>保存海报</text>
      </button>
      <button class="action-btn secondary" @click="sharePoster" :disabled="!posterImage">
        <text class="btn-icon">🎁</text>
        <text>分享给好友</text>
      </button>
      <button class="action-btn tertiary" @click="generatePoster" :disabled="generating">
        <text class="btn-icon">🔄</text>
        <text>{{ generating ? '生成中...' : '重新生成' }}</text>
      </button>
    </view>

    <!-- 提示 -->
    <view class="tips">
      <text>长按海报可保存到相册</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const resultUrl = ref('');
const posterImage = ref('');
const generating = ref(false);
let canvas = null;
let ctx = null;

// 获取页面参数
const pages = getCurrentPages();
const currentPage = pages[pages.length - 1];
resultUrl.value = decodeURIComponent(currentPage.$page.options.resultUrl || '');

onMounted(() => {
  // 延迟生成，等待页面加载
  setTimeout(() => {
    generatePoster();
  }, 300);
});

onUnmounted(() => {
  if (canvas) {
    canvas = null;
    ctx = null;
  }
});

// 生成海报
const generatePoster = async () => {
  if (generating.value) return;

  try {
    generating.value = true;
    uni.showLoading({ title: '生成中...' });

    // 下载图片
    const downloadRes = await uni.downloadFile({
      url: resultUrl.value
    });

    if (downloadRes.statusCode === 200) {
      // 获取图片信息
      const imageInfo = await uni.getImageInfo({
        src: downloadRes.tempFilePath
      });

      // 绘制海报
      await drawPoster(downloadRes.tempFilePath, imageInfo);
    } else {
      throw new Error('图片下载失败');
    }
  } catch (error) {
    console.error('生成海报失败', error);
    uni.showToast({
      title: '生成失败，请重试',
      icon: 'none'
    });
  } finally {
    uni.hideLoading();
    generating.value = false;
  }
};

// 绘制海报
const drawPoster = async (imagePath, imageInfo) => {
  return new Promise((resolve, reject) => {
    try {
      // 获取系统信息
      const systemInfo = uni.getSystemInfoSync();
      const width = 600; // 海报宽度
      const height = 800; // 海报高度
      const scale = systemInfo.pixelRatio || 2;

      // 创建canvas
      canvas = uni.createCanvasContext('sharePoster');
      ctx = canvas;

      // 设置canvas尺寸
      ctx.scale(scale, scale);

      // 绘制背景
      ctx.setFillStyle('#667eea');
      ctx.fillRect(0, 0, width, height);

      // 绘制装饰圆圈
      ctx.setFillStyle('rgba(255, 255, 255, 0.1)');
      ctx.beginPath();
      ctx.arc(width, 0, 200, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, height, 150, 0, Math.PI * 2);
      ctx.fill();

      // 绘制标题
      ctx.setFillStyle('#ffffff');
      ctx.setFontSize(32);
      ctx.setTextAlign('center');
      ctx.fillText('AI头像生成器', width / 2, 60);

      ctx.setFontSize(20);
      ctx.setFillStyle('rgba(255, 255, 255, 0.8)');
      ctx.fillText('一键生成专属头像', width / 2, 95);

      // 绘制图片容器
      const imgContainerWidth = 520;
      const imgContainerHeight = 520;
      const imgX = (width - imgContainerWidth) / 2;
      const imgY = 120;

      // 白色背景
      ctx.setFillStyle('#ffffff');
      ctx.fillRect(imgX, imgY, imgContainerWidth, imgContainerHeight);

      // 绘制头像
      const imgSize = 500;
      const imgPosX = (width - imgSize) / 2;
      const imgPosY = 130;

      ctx.drawImage(imagePath, imgPosX, imgPosY, imgSize, imgSize);

      // 绘制提示文字
      ctx.setFillStyle('#333333');
      ctx.setFontSize(24);
      ctx.fillText('长按保存或分享给好友', width / 2, height - 180);

      // 绘制二维码区域
      const qrSize = 100;
      const qrX = (width - qrSize) / 2;
      const qrY = height - 150;

      // 二维码背景
      ctx.setFillStyle('#ffffff');
      ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

      // 模拟二维码（实际应使用真实二维码）
      ctx.setFillStyle('#000000');
      ctx.fillRect(qrX + 10, qrY + 10, qrSize - 20, qrSize - 20);
      
      // 二维码文字
      ctx.setFillStyle('#ffffff');
      ctx.setFontSize(16);
      ctx.fillText('扫码体验', width / 2, height - 20);

      // 绘制完成
      ctx.draw(false, () => {
        // 导出图片
        uni.canvasToTempFilePath({
          canvasId: 'sharePoster',
          success: (res) => {
            posterImage.value = res.tempFilePath;
            resolve();
          },
          fail: (err) => {
            console.error('导出图片失败', err);
            reject(err);
          }
        });
      });
    } catch (error) {
      console.error('绘制海报失败', error);
      reject(error);
    }
  });
};

// 保存海报
const savePoster = () => {
  if (!posterImage.value) return;

  uni.saveImageToPhotosAlbum({
    filePath: posterImage.value,
    success: () => {
      uni.showToast({
        title: '保存成功',
        icon: 'success'
      });
    },
    fail: (err) => {
      if (err.errMsg.includes('auth')) {
        uni.showModal({
          title: '提示',
          content: '需要您授权保存相册',
          success: (res) => {
            if (res.confirm) {
              uni.openSetting();
            }
          }
        });
      } else {
        uni.showToast({
          title: '保存失败',
          icon: 'none'
        });
      }
    }
  });
};

// 分享海报
const sharePoster = () => {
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
    title: '我用AI生成了一张超酷的头像，你也来试试！',
    path: '/pages/index/index',
    imageUrl: posterImage.value
  };
});
</script>

<style scoped lang="scss">
.share-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 30rpx;
}

.poster-container {
  width: 100%;
  margin-bottom: 40rpx;
}

.poster-canvas {
  width: 600rpx;
  height: 800rpx;
  background: #ffffff;
  border-radius: 20rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
}

.poster-preview {
  width: 100%;
  border-radius: 20rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
  display: block;
}

.action-buttons {
  width: 100%;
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

.action-btn[disabled] {
  opacity: 0.5;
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

.tips {
  text-align: center;
  padding: 20rpx;
}

.tips text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}
</style>
