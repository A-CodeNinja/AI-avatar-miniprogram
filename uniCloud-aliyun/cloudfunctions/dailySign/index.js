'use strict';

exports.main = async (event, context) => {
  const { uid } = context;

  try {
    // 1. 获取用户信息
    const userDB = uniCloud.database().collection('users');
    const userRes = await userDB.doc(uid).get();

    if (!userRes.data || !userRes.data.length) {
      return { code: -1, msg: '用户不存在' };
    }

    const user = userRes.data[0];
    const today = new Date().toDateString();

    // 2. 检查是否已签到
    if (user.dailyCheck && user.dailyCheck.lastDate === today) {
      return { code: -2, msg: '今日已签到', today: today };
    }

    // 3. 计算连续签到天数
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let streak = 1;
    if (user.dailyCheck && user.dailyCheck.lastDate === yesterday.toDateString()) {
      streak = (user.dailyCheck.streak || 0) + 1;
    }

    // 4. 计算奖励（连续7天递增，第7天+40分，第8天起固定40分）
    let reward = 10;
    if (streak <= 7) {
      reward = 10 + (streak - 1) * 5;
    } else {
      reward = 40;
    }

    // 5. 更新用户信息
    await userDB.doc(uid).update({
      points: (user.points || 0) + reward,
      dailyCheck: {
        lastDate: today,
        streak: streak,
        totalDays: (user.dailyCheck ? user.dailyCheck.totalDays : 0) + 1
      },
      updateTime: Date.now()
    });

    // 6. 记录积分流水
    await uniCloud.database().collection('points_log').add({
      openid: uid,
      type: 'signin',
      change: reward,
      balance: (user.points || 0) + reward,
      desc: `连续签到${streak}天奖励`,
      createTime: Date.now()
    });

    return {
      code: 0,
      msg: '签到成功',
      reward: reward,
      streak: streak,
      today: today,
      totalDays: (user.dailyCheck ? user.dailyCheck.totalDays : 0) + 1
    };

  } catch (error) {
    console.error('签到失败', error);
    return {
      code: -99,
      msg: '签到失败，请稍后重试'
    };
  }
};
