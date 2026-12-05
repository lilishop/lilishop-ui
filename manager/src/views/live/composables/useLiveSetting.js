import { getSetting } from "@/api/index";

/** @type {Record<string, any> | null} */
let cachedSetting = null;
/** @type {Promise<Record<string, any> | null> | null} */
let fetchingPromise = null;

/** 获取直播配置（带缓存） */
export async function fetchLiveSetting(force = false) {
  if (!force && cachedSetting) {
    return cachedSetting;
  }
  if (!force && fetchingPromise) {
    return fetchingPromise;
  }

  fetchingPromise = (async () => {
    try {
      const res = await getSetting("LIVE_SETTING");
      if (res?.success && res?.result) {
        cachedSetting = res.result;
        return cachedSetting;
      }
      return null;
    } catch (error) {
      console.error("获取直播配置异常:", error);
      return null;
    } finally {
      fetchingPromise = null;
    }
  })();

  return fetchingPromise;
}

/** 解析 IM SDK AppID（系统设置，兼容旧逻辑） */
export function resolveSdkAppId(setting) {
  if (!setting?.imSdkAppid) {
    return 0;
  }
  const id = Number(setting.imSdkAppid);
  return Number.isNaN(id) ? 0 : id;
}

/** 从直播间详情解析 IM SDK AppID */
export function resolveSdkAppIdFromDetail(detail) {
  return resolveImConfigFromDetail(detail).sdkAppId;
}

/** 从直播间详情解析 IM 配置（仅接收服务端签发的 userSig，不在前端接触 IM SecretKey） */
export function resolveImConfigFromDetail(detail) {
  if (!detail) {
    return { sdkAppId: 0, userSig: "" };
  }

  const sdkRaw = detail.sdkAppId ?? detail.imSdkAppId ?? detail.imSdkAppid;
  const sdkAppId =
    sdkRaw == null || sdkRaw === "" ? 0 : Number(sdkRaw);

  const userSig =
    detail.userSig ?? detail.imUserSig ?? detail.adminUserSig ?? "";

  return {
    sdkAppId: Number.isNaN(sdkAppId) ? 0 : sdkAppId,
    userSig: String(userSig || ""),
  };
}
