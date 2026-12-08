// URL 判定ユーティリティ
// background.js（importScripts）と popup.html（<script>）から読み込む

const GOOGLE_CALENDAR_HOSTNAME = 'calendar.google.com';

// URL を解析し、https の calendar.google.com のときだけ true を返す。
// 部分文字列での判定（例: 'https://evil.example/?calendar.google.com'）を避けるため、
// ホスト名を完全一致で比べる。解析できない値（undefined、空文字、不正な文字列）は false。
function isGoogleCalendarUrl(url) {
  if (typeof url !== 'string' || url === '') {
    return false;
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch (e) {
    return false;
  }
  return parsed.protocol === 'https:' && parsed.hostname === GOOGLE_CALENDAR_HOSTNAME;
}

// Node.js から判定を確かめるときのためのエクスポート（拡張機能の実行時には使われない）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isGoogleCalendarUrl };
}
