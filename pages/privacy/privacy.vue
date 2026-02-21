<template>
  <view class="privacy-page">
    <view class="content">
      <text class="title">隐私政策</text>
      
      <view class="section">
        <text class="section-title">1. 信息收集</text>
        <text class="section-content">我们收集以下信息：</text>
        <text class="section-item">• 用户基本信息：包括昵称、头像等（仅当用户授权时收集）</text>
        <text class="section-item">• 设备信息：包括设备型号、操作系统版本等</text>
        <text class="section-item">• 使用数据：包括生成次数、积分记录等</text>
        <text class="section-item">• 上传图片：用户上传的照片（用于AI生成头像）</text>
      </view>

      <view class="section">
        <text class="section-title">2. 信息使用</text>
        <text class="section-content">我们使用收集的信息用于：</text>
        <text class="section-item">• 提供AI头像生成服务</text>
        <text class="section-item">• 维护用户账户和积分系统</text>
        <text class="section-item">• 改进产品功能和用户体验</text>
        <text class="section-item">• 防止欺诈和滥用行为</text>
      </view>

      <view class="section">
        <text class="section-title">3. 信息存储</text>
        <text class="section-content">您的信息存储在安全的云服务器中，我们采取合理的安全措施保护您的信息安全。</text>
        <text class="section-item">• 用户信息存储在云数据库中，采用严格的权限控制</text>
        <text class="section-item">• 图片存储在云存储中，自动过期清理</text>
        <text class="section-item">• 所有数据传输均采用加密方式</text>
      </view>

      <view class="section">
        <text class="section-title">4. 信息共享</text>
        <text class="section-content">我们不会向第三方出售、出租或以其他方式共享您的个人信息，除非：</text>
        <text class="section-item">• 获得您的明确同意</text>
        <text class="section-item">• 法律法规要求或政府机关要求</text>
        <text class="section-item">• 为保护我们的合法权益</text>
        <text class="section-item">• 与第三方服务提供商合作（仅限提供服务所需）</text>
      </view>

      <view class="section">
        <text class="section-title">5. 信息安全</text>
        <text class="section-content">我们采取以下措施保护您的信息安全：</text>
        <text class="section-item">• 使用加密技术保护数据传输</text>
        <text class="section-item">• 采用严格的权限控制机制</text>
        <text class="section-item">• 定期进行安全审计和漏洞修复</text>
        <text class="section-item">• 限制员工对用户数据的访问权限</text>
      </view>

      <view class="section">
        <text class="section-title">6. 用户权利</text>
        <text class="section-content">您拥有以下权利：</text>
        <text class="section-item">• 访问您的个人信息</text>
        <text class="section-item">• 更正不准确的个人信息</text>
        <text class="section-item">• 删除您的个人信息</text>
        <text class="section-item">• 撤销授权同意</text>
        <text class="section-item">• 投诉和举报</text>
      </view>

      <view class="section">
        <text class="section-title">7. 未成年人保护</text>
        <text class="section-content">我们特别重视未成年人的个人信息保护。如果您是未成年人，请在监护人的指导下使用本服务。</text>
      </view>

      <view class="section">
        <text class="section-title">8. 政策更新</text>
        <text class="section-content">我们可能会不时更新本隐私政策。更新后的政策将在本页面发布，请您定期查看。</text>
      </view>

      <view class="section">
        <text class="section-title">9. 联系我们</text>
        <text class="section-content">如果您对本隐私政策有任何疑问或建议，请通过以下方式联系我们：</text>
        <text class="section-item">• 邮箱：xxx@example.com</text>
        <text class="section-item">• 客服微信：xxx</text>
      </view>

      <view class="footer">
        <text class="footer-text">最后更新日期：2024年</text>
      </view>
    </view>
  </view>
</template>

<script setup>
// 隐私政策页面
</script>

<style scoped lang="scss">
.privacy-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 30rpx;
}

.content {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx;
}

.title {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  text-align: center;
  margin-bottom: 40rpx;
}

.section {
  margin-bottom: 40rpx;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
  margin-bottom: 20rpx;
}

.section-content {
  display: block;
  font-size: 28rpx;
  color: #666666;
  line-height: 1.8;
  margin-bottom: 16rpx;
}

.section-item {
  display: block;
  font-size: 26rpx;
  color: #666666;
  line-height: 1.8;
  padding-left: 20rpx;
  margin-bottom: 12rpx;
}

.footer {
  margin-top: 60rpx;
  padding-top: 30rpx;
  border-top: 1rpx solid #f0f0f0;
  text-align: center;
}

.footer-text {
  font-size: 24rpx;
  color: #999999;
}
</style>
