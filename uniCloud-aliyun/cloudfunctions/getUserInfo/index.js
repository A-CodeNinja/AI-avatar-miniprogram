'use strict';

exports.main = async (event, context) => {
  const { uid } = context;

  try {
    // 查询用户信息
    const userDB = uniCloud.database().collection('users');
    const userRes = await userDB.doc(uid).get();

    // 用户不存在则创建
    if (!userRes.data || !userRes.data.length) {
      const newUser = {
        _openid: uid,
        points: 100, // 新用户赠送100积分
        totalGenerate: 0,
        dailyGenerate: 0,
        lastGenerateDate: '',
        dailyCheck: {
          lastDate: '',
          streak: 0,
          totalDays: 0
        },
        shareCount: 0,
        adWatchCount: 0,
        createTime: Date.now(),
        updateTime: Date.now()
      };

      await userDB.add(newUser);

      return {
        code: 0,
        msg: '用户创建成功',
        data: {
          userInfo: newUser,
          isNewUser: true
        }
      };
    }

    return {
      code: 0,
      msg: '获取成功',
      data: {
        userInfo: userRes.data[0],
        isNewUser: false
      }
    };

  } catch (error) {
    console.error('获取用户信息失败', error);
    return {
      code: -1,
      msg: '获取用户信息失败'
    };
  }
};
