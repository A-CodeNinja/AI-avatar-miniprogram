// Pinia状态管理
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: {
      nickname: '微信用户',
      avatar: ''
    },
    points: 100,
    totalGenerate: 0,
    dailyGenerate: 0,
    dailyCheck: {
      lastDate: '',
      streak: 0,
      totalDays: 0
    }
  }),

  getters: {
    isLoggedIn: (state) => !!state.userInfo,
    isSignedToday: (state) => {
      const today = new Date().toDateString();
      return state.dailyCheck.lastDate === today;
    }
  },

  actions: {
    // 设置用户信息
    setUserInfo(userInfo) {
      this.userInfo = userInfo;
    },

    // 更新积分
    updatePoints(delta) {
      this.points += delta;
    },

    // 更新生成次数
    updateGenerateCount(delta) {
      this.totalGenerate += delta;
      this.dailyGenerate += delta;
    },

    // 更新签到信息
    updateDailyCheck(checkInfo) {
      this.dailyCheck = { ...this.dailyCheck, ...checkInfo };
    },

    // 重置每日数据
    resetDaily() {
      this.dailyGenerate = 0;
    },

    // 清空用户信息
    clearUser() {
      this.userInfo = null;
      this.points = 100;
      this.totalGenerate = 0;
      this.dailyGenerate = 0;
      this.dailyCheck = {
        lastDate: '',
        streak: 0,
        totalDays: 0
      };
    }
  }
});

export const useAppStore = defineStore('app', {
  state: () => ({
    selectedStyle: '',
    uploadedImage: '',
    generateResult: null,
    isGenerating: false
  }),

  actions: {
    // 设置选中的风格
    setSelectedStyle(styleId) {
      this.selectedStyle = styleId;
    },

    // 设置上传的图片
    setUploadedImage(filePath) {
      this.uploadedImage = filePath;
    },

    // 设置生成结果
    setGenerateResult(result) {
      this.generateResult = result;
    },

    // 设置生成状态
    setGenerating(status) {
      this.isGenerating = status;
    }
  }
});
