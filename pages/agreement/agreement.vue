<template>
  <view class="agreement-page">
    <view class="content">
      <text class="title">用户协议</text>
      
      <view class="section">
        <text class="section-title">1. 服务条款</text>
        <text class="section-content">欢迎使用AI头像生成器！使用本服务即表示您同意遵守本协议。请您仔细阅读本协议的全部内容。</text>
      </view>

      <view class="section">
        <text class="section-title">2. 服务说明</text>
        <text class="section-content">本服务是一款基于人工智能技术的头像生成工具，提供以下功能：</text>
        <text class="section-item">• 上传照片进行AI风格转换</text>
        <text class="section-item">• 多种风格选择（动漫、写实、3D等）</text>
        <text class="section-item">• 积分系统和奖励机制</text>
        <text class="section-item">• 头像保存和分享功能</text>
      </view>

      <view class="section">
        <text class="section-title">3. 用户义务</text>
        <text class="section-content">使用本服务时，您同意：</text>
        <text class="section-item">• 遵守所有适用的法律法规</text>
        <text class="section-item">• 不上传违法、违规或侵权内容</text>
        <text class="section-item">• 不利用本服务进行任何商业用途</text>
        <text class="section-item">• 不恶意刷积分或滥用服务</text>
        <text class="section-item">• 尊重他人的知识产权和隐私权</text>
      </view>

      <view class="section">
        <text class="section-title">4. AI生成内容声明</text>
        <text class="section-content">重要提示：</text>
        <text class="section-item">• AI生成内容仅供参考，不代表任何官方立场</text>
        <text class="section-item">• AI生成结果可能存在差异，不保证100%准确</text>
        <text class="section-item">• 禁止将AI生成内容用于非法、侵权或商业用途</text>
        <text class="section-item">• 用户对AI生成内容的使用后果自负</text>
        <text class="section-item">• 我们不对AI生成内容的质量或准确性承担任何责任</text>
      </view>

      <view class="section">
        <text class="section-title">5. 知识产权</text>
        <text class="section-content">• 本服务的所有内容（包括但不限于文字、图片、软件等）的知识产权归我们所有</text>
        <text class="section-item">• 您上传的照片及AI生成结果的版权归您所有</text>
        <text class="section-item">• 未经授权，不得将本服务用于商业用途</text>
        <text class="section-item">• 禁止逆向工程、破解或复制本服务的任何部分</text>
      </view>

      <view class="section">
        <text class="section-title">6. 免责声明</text>
        <text class="section-content">在法律允许的最大范围内，我们不对以下情况承担责任：</text>
        <text class="section-item">• 因网络故障、系统维护等导致的服务中断</text>
        <text class="section-item">• AI生成内容的质量或准确性问题</text>
        <text class="section-item">• 第三方服务的问题（如AI API故障）</text>
        <text class="section-item">• 用户使用本服务造成的任何损失或损害</text>
        <text class="section-item">• 不可抗力因素导致的问题</text>
      </view>

      <view class="section">
        <text class="section-title">7. 服务变更</text>
        <text class="section-content">我们保留随时修改、暂停或终止本服务的权利，恕不另行通知。我们不对服务的中断或终止承担责任。</text>
      </view>

      <view class="section">
        <text class="section-title">8. 违约处理</text>
        <text class="section-content">如您违反本协议，我们有权：</text>
        <text class="section-item">• 暂停或终止您的账户</text>
        <text class="section-item">• 删除您上传的内容</text>
        <text class="section-item">• 追究您的法律责任</text>
      </view>

      <view class="section">
        <text class="section-title">9. 隐私保护</text>
        <text class="section-content">我们重视您的隐私保护。关于我们如何收集、使用、存储您的个人信息，请查看我们的《隐私政策》。</text>
      </view>

      <view class="section">
        <text class="section-title">10. 争议解决</text>
        <text class="section-content">本协议受中华人民共和国法律管辖。如发生争议，双方应友好协商解决；协商不成的，可向有管辖权的人民法院提起诉讼。</text>
      </view>

      <view class="section">
        <text class="section-title">11. 联系我们</text>
        <text class="section-content">如您对本协议有任何疑问，请通过以下方式联系我们：</text>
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
// 用户协议页面
</script>

<style scoped lang="scss">
.agreement-page {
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
