<template>
  <view class="test-page">
    <view class="content">
      <text class="title">测试页面</text>
      <text class="text">如果您能看到这段文字,说明小程序运行正常!</text>
    </view>
  </view>
</template>

<script setup>
console.log('Test page loaded');
</script>

<style scoped>
.test-page {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
}

.content {
  text-align: center;
}

.title {
  font-size: 60rpx;
  font-weight: bold;
  color: #667eea;
  display: block;
  margin-bottom: 40rpx;
}

.text {
  font-size: 32rpx;
  color: #333333;
  display: block;
}
</style>
