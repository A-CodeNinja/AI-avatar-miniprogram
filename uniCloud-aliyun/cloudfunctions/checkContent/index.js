'use strict';

exports.main = async (event, context) => {
  const { fileID } = event;

  try {
    // 1. 下载图片
    const downloadRes = await uniCloud.downloadFile({
      fileID: fileID
    });

    if (!downloadRes.fileContent) {
      return { code: -1, msg: '图片下载失败' };
    }

    // 2. 调用微信安全接口审核
    const secCheckRes = await uniCloud.securityClient().imgSecCheck({
      image: downloadRes.fileContent
    });

    if (secCheckRes.errCode === 0) {
      return {
        code: 0,
        msg: '内容审核通过',
        isSafe: true
      };
    } else {
      return {
        code: -2,
        msg: '图片包含违规内容',
        isSafe: false,
        errCode: secCheckRes.errCode
      };
    }

  } catch (error) {
    console.error('内容审核失败', error);
    return {
      code: -99,
      msg: '审核失败，请稍后重试'
    };
  }
};
