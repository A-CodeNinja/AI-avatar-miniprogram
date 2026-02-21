'use strict';

exports.main = async (event, context) => {
  const { uid } = context;
  const { type, amount, desc } = event;

  try {
    // 1. 获取用户信息
    const userDB = uniCloud.database().collection('users');
    const userRes = await userDB.doc(uid).get();

    if (!userRes.data || !userRes.data.length) {
      return { code: -1, msg: '用户不存在' };
    }

    const user = userRes.data[0];
    const today = new Date().toDateString();

    // 2. 根据类型检查限制
    if (type === 'ad') {
      // 观看广告次数限制
      if (user.adWatchCount >= 5) {
        return { code: -2, msg: '今日观看广告次数已达上限' };
      }
    } else if (type === 'share') {
      // 分享次数限制
      if (user.shareCount >= 2) {
        return { code: -3, msg: '今日分享次数已达上限' };
      }
    }

    // 3. 更新积分
    const newPoints = (user.points || 0) + amount;
    const updateData = {
      points: newPoints,
      updateTime: Date.now()
    };

    if (type === 'ad') {
      updateData.adWatchCount = (user.adWatchCount || 0) + 1;
      if (user.lastAdDate !== today) {
        updateData.adWatchCount = 1;
        updateData.lastAdDate = today;
      }
    } else if (type === 'share') {
      updateData.shareCount = (user.shareCount || 0) + 1;
      if (user.lastShareDate !== today) {
        updateData.shareCount = 1;
        updateData.lastShareDate = today;
      }
    }

    await userDB.doc(uid).update(updateData);

    // 4. 记录积分流水
    await uniCloud.database().collection('points_log').add({
      openid: uid,
      type: type,
      change: amount,
      balance: newPoints,
      desc: desc || '积分变动',
      createTime: Date.now()
    });

    return {
      code: 0,
      msg: '积分更新成功',
      points: newPoints
    };

  } catch (error) {
    console.error('更新积分失败', error);
    return {
      code: -99,
      msg: '系统错误，请稍后重试'
    };
  }
};
