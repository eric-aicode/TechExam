/**
 * 生活科技線上測驗系統 (TechExam) — 前端共用設定與 API 呼叫器
 * 部署前請將 GAS_API_URL 與 GOOGLE_CLIENT_ID 改為您實際的值。
 */
window.TECH_EXAM_CONFIG = {
  APP_NAME: '生活科技線上測驗系統',
  PUBLIC_BASE_URL: 'https://eric-aicode.github.io/TechExam/',
  // 請替換為 GAS 部署後取得的 Web App /exec 網址
  GAS_API_URL: 'https://script.google.com/macros/s/AKfycbyHWx9sdhaW2QNfNOoqDeRi22mhUnIrHXXoQwYVVRPImplTtuB8OoHxx2fmdxJKqF_R/exec',
  // 請替換為 Google Cloud Console 申請的 Web OAuth 2.0 Client ID（供教師 Google 一鍵登入用）
  GOOGLE_CLIENT_ID: 'YOUR_GOOGLE_OAUTH_CLIENT_ID.apps.googleusercontent.com'
};

window.callGasApi = async function (action, payload = {}) {
  const url = window.TECH_EXAM_CONFIG.GAS_API_URL;
  if (!url || url.includes('YOUR_DEPLOYED_WEBAPP_ID')) {
    throw new Error('尚未在 config.js 設定有效的 GAS_API_URL');
  }
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload })
  });
  if (!resp.ok) {
    throw new Error(`HTTP 錯誤 (${resp.status})`);
  }
  const json = await resp.json();
  if (!json.ok) {
    throw new Error(json.error || '伺服器回傳失敗');
  }
  return json.data;
};
