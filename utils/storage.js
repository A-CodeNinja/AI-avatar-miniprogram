// 本地存储工具
import { config } from './config.js';

// 设置存储
export function setStorage(key, value) {
  try {
    uni.setStorageSync(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('存储失败', e);
    return false;
  }
}

// 获取存储
export function getStorage(key, defaultValue = null) {
  try {
    const value = uni.getStorageSync(key);
    return value ? JSON.parse(value) : defaultValue;
  } catch (e) {
    console.error('读取存储失败', e);
    return defaultValue;
  }
}

// 删除存储
export function removeStorage(key) {
  try {
    uni.removeStorageSync(key);
    return true;
  } catch (e) {
    console.error('删除存储失败', e);
    return false;
  }
}

// 清空所有存储
export function clearStorage() {
  try {
    uni.clearStorageSync();
    return true;
  } catch (e) {
    console.error('清空存储失败', e);
    return false;
  }
}

// 用户信息相关
export function saveUserInfo(userInfo) {
  return setStorage(config.storage.USER_INFO, userInfo);
}

export function getUserInfo() {
  return getStorage(config.storage.USER_INFO, null);
}

export function removeUserInfo() {
  return removeStorage(config.storage.USER_INFO);
}

// 选中风格
export function saveSelectedStyle(styleId) {
  return setStorage(config.storage.SELECTED_STYLE, styleId);
}

export function getSelectedStyle() {
  return getStorage(config.storage.SELECTED_STYLE, '');
}

// 上传的图片
export function saveUploadedImage(filePath) {
  return setStorage(config.storage.UPLOADED_IMAGE, filePath);
}

export function getUploadedImage() {
  return getStorage(config.storage.UPLOADED_IMAGE, '');
}

// 生成结果
export function saveGenerateResult(result) {
  return setStorage(config.storage.GENERATE_RESULT, result);
}

export function getGenerateResult() {
  return getStorage(config.storage.GENERATE_RESULT, null);
}
