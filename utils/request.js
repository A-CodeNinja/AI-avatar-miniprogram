// UniCloud请求封装
import { config } from './config.js';

// 调用云函数
export function callCloudFunction(name, data = {}) {
  return new Promise((resolve, reject) => {
    uniCloud.callFunction({
      name,
      data,
      success: (res) => {
        if (res.result.code === 0) {
          resolve(res.result);
        } else {
          uni.showToast({
            title: res.result.msg || '操作失败',
            icon: 'none',
            duration: 2000
          });
          reject(res.result);
        }
      },
      fail: (err) => {
        console.error('云函数调用失败', err);
        uni.showToast({
          title: '网络错误，请重试',
          icon: 'none',
          duration: 2000
        });
        reject(err);
      }
    });
  });
}

// 上传文件到云存储
export function uploadFile(filePath, cloudPath) {
  return new Promise((resolve, reject) => {
    uniCloud.uploadFile({
      filePath,
      cloudPath,
      success: (res) => {
        resolve(res);
      },
      fail: (err) => {
        console.error('文件上传失败', err);
        reject(err);
      }
    });
  });
}

// 下载文件
export function downloadFile(fileID) {
  return new Promise((resolve, reject) => {
    uniCloud.downloadFile({
      fileID,
      success: (res) => {
        resolve(res);
      },
      fail: (err) => {
        console.error('文件下载失败', err);
        reject(err);
      }
    });
  });
}

// 压缩图片
export function compressImage(src, quality = 80) {
  return new Promise((resolve) => {
    uni.compressImage({
      src,
      quality,
      success: (res) => {
        resolve(res.tempFilePath);
      },
      fail: () => {
        resolve(src); // 压缩失败返回原图
      }
    });
  });
}

// 选择图片
export function chooseImage(count = 1) {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        resolve(res.tempFilePaths[0]);
      },
      fail: (err) => {
        console.error('选择图片失败', err);
        reject(err);
      }
    });
  });
}

// 保存图片到相册
export function saveImageToPhotosAlbum(filePath) {
  return new Promise((resolve, reject) => {
    uni.saveImageToPhotosAlbum({
      filePath,
      success: () => {
        uni.showToast({
          title: '保存成功',
          icon: 'success',
          duration: 2000
        });
        resolve();
      },
      fail: (err) => {
        if (err.errMsg.includes('auth')) {
          uni.showModal({
            title: '提示',
            content: '需要您授权保存相册',
            success: (modalRes) => {
              if (modalRes.confirm) {
                uni.openSetting();
              }
            }
          });
        } else {
          uni.showToast({
            title: '保存失败',
            icon: 'none',
            duration: 2000
          });
        }
        reject(err);
      }
    });
  });
}

// 预览图片
export function previewImage(urls, current = 0) {
  uni.previewImage({
    urls,
    current
  });
}

// 显示加载
export function showLoading(title = '加载中...') {
  uni.showLoading({
    title,
    mask: true
  });
}

// 隐藏加载
export function hideLoading() {
  uni.hideLoading();
}
