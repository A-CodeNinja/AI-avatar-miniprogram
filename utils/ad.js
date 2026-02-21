// 广告管理
import { config } from './config.js';

class AdManager {
  constructor() {
    this.rewardedAd = null;
    this.interstitialAd = null;
    this.bannerAd = null;
    this.isInitialized = false;
  }

  // 初始化广告
  init() {
    if (this.isInitialized) return;

    // #ifdef MP-WEIXIN
    this.initRewardedAd();
    this.initInterstitialAd();
    this.initBannerAd();
    this.isInitialized = true;
    // #endif
  }

  // 初始化激励视频广告
  initRewardedAd() {
    // #ifdef MP-WEIXIN
    if (wx.createRewardedVideoAd && config.ad.rewardedUnitId) {
      this.rewardedAd = wx.createRewardedVideoAd({
        adUnitId: config.ad.rewardedUnitId
      });

      this.rewardedAd.onLoad(() => {
        console.log('激励视频广告加载成功');
      });

      this.rewardedAd.onError((err) => {
        console.error('激励视频广告错误', err);
      });

      this.rewardedAd.onClose((res) => {
        if (res && res.isEnded) {
          // 用户完整观看
          uni.showToast({
            title: '积分+20',
            icon: 'success',
            duration: 2000
          });
        }
      });
    }
    // #endif
  }

  // 初始化插屏广告
  initInterstitialAd() {
    // #ifdef MP-WEIXIN
    if (wx.createInterstitialAd && config.ad.interstitialUnitId) {
      this.interstitialAd = wx.createInterstitialAd({
        adUnitId: config.ad.interstitialUnitId
      });

      this.interstitialAd.onLoad(() => {
        console.log('插屏广告加载成功');
      });

      this.interstitialAd.onError((err) => {
        console.error('插屏广告错误', err);
      });
    }
    // #endif
  }

  // 初始化Banner广告
  initBannerAd() {
    // #ifdef MP-WEIXIN
    if (wx.createBannerAd && config.ad.bannerUnitId) {
      this.bannerAd = wx.createBannerAd({
        adUnitId: config.ad.bannerUnitId,
        adIntervals: 30,
        style: {
          left: 0,
          top: 0,
          width: 320
        }
      });

      this.bannerAd.onResize((res) => {
        this.bannerAd.style.top = uni.getSystemInfoSync().windowHeight - res.height;
      });

      this.bannerAd.onError((err) => {
        console.error('Banner广告错误', err);
      });
    }
    // #endif
  }

  // 展示激励视频广告
  showRewardedAd() {
    return new Promise((resolve, reject) => {
      // #ifdef MP-WEIXIN
      if (!this.rewardedAd) {
        uni.showToast({
          title: '广告初始化中',
          icon: 'none',
          duration: 2000
        });
        reject(new Error('广告未初始化'));
        return;
      }

      this.rewardedAd.show().catch((err) => {
        // 加载失败，重新加载
        this.rewardedAd.load().then(() => {
          this.rewardedAd.show().then(() => {
            resolve(true);
          }).catch(reject);
        }).catch(reject);
      });

      this.rewardedAd.onClose((res) => {
        if (res && res.isEnded) {
          resolve(true); // 完整观看
        } else {
          resolve(false); // 中途关闭
        }
      });
      // #endif

      // #ifndef MP-WEIXIN
      resolve(true); // 非微信环境模拟观看成功
      // #endif
    });
  }

  // 展示插屏广告
  showInterstitial() {
    // #ifdef MP-WEIXIN
    if (this.interstitialAd) {
      this.interstitialAd.show().catch((err) => {
        console.error('插屏广告展示失败', err);
      });
    }
    // #endif
  }

  // 销毁Banner广告
  destroyBanner() {
    // #ifdef MP-WEIXIN
    if (this.bannerAd) {
      this.bannerAd.destroy();
      this.bannerAd = null;
    }
    // #endif
  }
}

// 导出单例
const adManager = new AdManager();
export default adManager;
