'use strict';

const STYLE_PROMPTS = {
  anime: 'anime style avatar, vibrant colors, manga style, high quality, detailed features',
  realistic: 'photorealistic portrait, professional lighting, high resolution, detailed face',
  cartoon3d: '3D cartoon style, Pixar inspired, soft lighting, cute character design',
  sketch: 'pencil sketch portrait, monochrome, artistic, detailed lines, shading',
  watercolor: 'watercolor painting portrait, artistic, soft colors, dreamy atmosphere',
  pixel: 'pixel art avatar, retro game style, 8-bit, vibrant colors',
  oil: 'oil painting portrait, artistic style, rich colors, textured',
  cyberpunk: 'cyberpunk style avatar, neon lights, futuristic, high tech aesthetic'
};

const STYLE_COSTS = {
  anime: 10,
  realistic: 10,
  cartoon3d: 10,
  sketch: 10,
  watercolor: 10,
  pixel: 10,
  oil: 15,
  cyberpunk: 15
};

exports.main = async (event, context) => {
  const { fileID, styleType } = event;
  const { uid } = context;

  try {
    // 1. 获取用户信息
    const userDB = uniCloud.database().collection('users');
    const userRes = await userDB.doc(uid).get();

    if (!userRes.data || !userRes.data.length) {
      return { code: -1, msg: '用户不存在' };
    }

    const user = userRes.data[0];
    const cost = STYLE_COSTS[styleType] || 10;

    // 2. 检查积分
    if (user.points < cost) {
      return { code: -2, msg: '积分不足' };
    }

    // 3. 检查今日生成次数
    const today = new Date().toDateString();
    if (user.lastGenerateDate !== today) {
      await userDB.doc(uid).update({
        dailyGenerate: 0,
        lastGenerateDate: today
      });
    } else if (user.dailyGenerate >= 10) {
      return { code: -3, msg: '今日生成次数已达上限，明日再试' };
    }

    // 4. 下载原图
    const downloadRes = await uniCloud.downloadFile({
      fileID: fileID
    });

    if (!downloadRes.fileContent) {
      return { code: -4, msg: '图片下载失败' };
    }

    // 5. 内容安全审核
    const secCheckRes = await uniCloud.securityClient().imgSecCheck({
      image: downloadRes.fileContent
    });

    if (secCheckRes.errCode !== 0) {
      return { code: -5, msg: '图片包含违规内容' };
    }

    // 6. 调用AI生成API
    const prompt = STYLE_PROMPTS[styleType] || STYLE_PROMPTS.anime;
    const aiResult = await callAIAPI(downloadRes.fileContent, prompt);

    if (!aiResult.success) {
      // 退还积分
      await refundPoints(uid, cost);
      return { code: -6, msg: 'AI生成失败，积分已退还' };
    }

    // 7. 上传结果到云存储
    const uploadRes = await uniCloud.uploadFile({
      cloudPath: `results/${Date.now()}_${uid}.jpg`,
      fileContent: Buffer.from(aiResult.imageData, 'base64')
    });

    // 8. 更新用户积分和生成次数
    await userDB.doc(uid).update({
      points: user.points - cost,
      totalGenerate: user.totalGenerate + 1,
      dailyGenerate: (user.dailyGenerate || 0) + 1,
      updateTime: Date.now()
    });

    // 9. 记录积分流水
    await uniCloud.database().collection('points_log').add({
      openid: uid,
      type: 'generate',
      change: -cost,
      balance: user.points - cost,
      desc: `生成头像-${styleType}`,
      createTime: Date.now()
    });

    // 10. 保存生成记录
    await uniCloud.database().collection('images').add({
      openid: uid,
      originalUrl: fileID,
      resultUrl: uploadRes.fileID,
      styleType: styleType,
      status: 'success',
      createTime: Date.now()
    });

    return {
      code: 0,
      msg: '生成成功',
      resultUrl: uploadRes.fileID,
      tempFileURL: uploadRes.tempFileURL
    };

  } catch (error) {
    console.error('生成失败', error);
    return {
      code: -99,
      msg: '系统错误，请稍后重试'
    };
  }
};

// 调用AI API
async function callAIAPI(imageBuffer, prompt) {
  try {
    // 使用DeepSeek API
    const apiKey = process.env.DEEPSEEK_API_KEY || '';
    const apiURL = 'https://api.deepseek.com/v1/images/generations';

    const res = await uniCloud.httpclient.request(apiURL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: 'deepseek-vl-1.5',
        prompt: prompt,
        image: imageBuffer.toString('base64'),
        n: 1,
        size: '512x512',
        response_format: 'b64_json'
      },
      timeout: 30000
    });

    if (res.status === 200 && res.data && res.data.images && res.data.images.length) {
      return {
        success: true,
        imageData: res.data.images[0].b64_json
      };
    }

    console.error('AI API响应异常', res.data);
    return { success: false };

  } catch (error) {
    console.error('AI API调用失败', error);
    return { success: false };
  }
}

// 退还积分
async function refundPoints(uid, amount) {
  try {
    const userDB = uniCloud.database().collection('users');
    const userRes = await userDB.doc(uid).get();

    if (userRes.data && userRes.data.length) {
      const user = userRes.data[0];
      await userDB.doc(uid).update({
        points: user.points + amount
      });

      await uniCloud.database().collection('points_log').add({
        openid: uid,
        type: 'refund',
        change: amount,
        balance: user.points + amount,
        desc: '生成失败退还积分',
        createTime: Date.now()
      });
    }
  } catch (error) {
    console.error('退还积分失败', error);
  }
}
