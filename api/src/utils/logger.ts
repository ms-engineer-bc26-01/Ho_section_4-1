// backend/utils/logger.ts

// .env から設定を読み込む。未設定なら 'access' レベルにする
const CURRENT_LOG_LEVEL = process.env.LOG_LEVEL || "access";

export const logger = {
  // ① [ERROR]: 不具合。常に表示。
  error: (msg: string, detail?: any) => {
    console.error(`[ERROR] ${new Date().toLocaleString()}: ${msg}`, detail || "");
  },

  // ② [ACCESS]: 誰がどのAPIに来たか。'access' か 'debug' のとき表示。
  access: (method: string, url: string) => {
    if (["access", "debug"].includes(CURRENT_LOG_LEVEL)) {
      console.log(`[ACCESS] ${new Date().toLocaleString()}: ${method} ${url}`);
    }
  },

  // ③ [DEBUG]: 開発用。'debug' のときだけ詳細に表示。
  debug: (msg: string, data?: any) => {
    if (CURRENT_LOG_LEVEL === "debug") {
      console.log(`[DEBUG] ${new Date().toLocaleString()}: ${msg}`, data || "");
    }
  }
};