// 全局配置
export const config = {
  // AI API配置
  ai: {
    baseURL: 'https://api.deepseek.com/v1',
    model: 'deepseek-vl-1.5',
    timeout: 30000
  },

  // 风格配置
  styles: [
    {
      id: 'anime',
      name: '动漫风格',
      icon: '🎨',
      prompt: 'anime style avatar, vibrant colors, manga style, high quality, detailed features',
      cost: 10,
      exampleImage: '',
      color: '#FF6B6B'
    },
    {
      id: 'realistic',
      name: '写实风格',
      icon: '📸',
      prompt: 'photorealistic portrait, professional lighting, high resolution, detailed face',
      cost: 10,
      exampleImage: '',
      color: '#4ECDC4'
    },
    {
      id: 'cartoon3d',
      name: '3D卡通',
      icon: '🎬',
      prompt: '3D cartoon style, Pixar inspired, soft lighting, cute character design',
      cost: 10,
      exampleImage: '',
      color: '#FFE66D'
    },
    {
      id: 'sketch',
      name: '素描风格',
      icon: '✏️',
      prompt: 'pencil sketch portrait, monochrome, artistic, detailed lines, shading',
      cost: 10,
      exampleImage: '',
      color: '#95E1D3'
    },
    {
      id: 'watercolor',
      name: '水彩风格',
      icon: '💧',
      prompt: 'watercolor painting portrait, artistic, soft colors, dreamy atmosphere',
      cost: 10,
      exampleImage: '',
      color: '#F38181'
    },
    {
      id: 'pixel',
      name: '像素风格',
      icon: '👾',
      prompt: 'pixel art avatar, retro game style, 8-bit, vibrant colors',
      cost: 10,
      exampleImage: '',
      color: '#AA96DA'
    },
    {
      id: 'oil',
      name: '油画风格',
      icon: '🖼️',
      prompt: 'oil painting portrait, artistic style, rich colors, textured',
      cost: 15,
      exampleImage: '',
      color: '#FCBAD3'
    },
    {
      id: 'cyberpunk',
      name: '赛博朋克',
      icon: '🤖',
      prompt: 'cyberpunk style avatar, neon lights, futuristic, high tech aesthetic',
      cost: 15,
      exampleImage: '',
      color: '#00D9FF'
    }
  ],

  // 积分配置
  points: {
    newUserReward: 100,
    dailySign: {
      base: 10,
      increment: 5,
      maxConsecutive: 7,
      rewardAfter7: 40
    },
    watchAd: 20,
    shareToFriend: 15,
    inviteUser: 50,
    maxDailyAdWatch: 5,
    maxDailyShare: 2
  },

  // 广告配置
  ad: {
    rewardedUnitId: '', // 需要填写
    bannerUnitId: '',  // 需要填写
    interstitialUnitId: '' // 需要填写
  },

  // 存储键名
  storage: {
    USER_INFO: 'user_info',
    SELECTED_STYLE: 'selected_style',
    UPLOADED_IMAGE: 'uploaded_image',
    GENERATE_RESULT: 'generate_result'
  }
};

// 获取风格配置
export function getStyleById(styleId) {
  return config.styles.find(s => s.id === styleId) || config.styles[0];
}

// 计算签到奖励
export function calculateSignReward(streakDays) {
  const { base, increment, maxConsecutive, rewardAfter7 } = config.points.dailySign;
  if (streakDays < maxConsecutive) {
    return base + (streakDays - 1) * increment;
  }
  return rewardAfter7;
}
