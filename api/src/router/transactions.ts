import { Router, Request, Response } from "express";
import { logger } from "../utils/logger"; //ログ

const router = Router();

//Types定義
export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  date: string;
  title: string;
  amount: number;
  type: TransactionType;
}

//In-memory DB
let transactions: Transaction[] = [
  { id: 1, date: "2026-03-02", title: "ランチ", amount: 1200, type: "expense" }
];
let idCounter = 2;

//Validation
const validateTransaction = (data: any): string[] => {
  const errors: string[] = [];
  if (!data.title?.trim()) errors.push("タイトル必須");
  if (typeof data.amount !== "number" || isNaN(data.amount)) errors.push("金額は数値必須");
  if (!["income", "expense"].includes(data.type)) errors.push("タイプ不正");
  if (!data.date) errors.push("日付必須");
  return errors;
};

//Routes

// 一覧取得
router.get("/", (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);
  res.json(transactions);
});

// 新規登録
router.post("/", (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);

  try {
    // デバッグ用：titleに"crash"が含まれる場合に例外を投げるテスト
    if (req.body.title === "crash") {
      throw new Error("システム障害のテストです");
    }

    // バリデーションチェック
    const errorMessages = validateTransaction(req.body);
    if (errorMessages.length > 0) {
      logger.error("バリデーション失敗", errorMessages);
      return res.status(400).json({ error: "Validation Failed", details: errorMessages });
    }

    const { title, amount, type, date } = req.body;
    const newTransaction: Transaction = {
      id: idCounter++,
      title: title.trim(),
      amount,
      type: type as TransactionType,
      date
    };

    transactions.push(newTransaction);
    logger.debug("登録完了", newTransaction);
    
    res.status(201).json(newTransaction);

  } catch (err) {
    // 例外処理：サーバーを落とさずエラーログを記録
    logger.error("POST処理中に予期せぬエラーが発生", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 削除
router.delete("/:id", (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);

  try {
    const id = parseInt(req.params.id as string);
    const initialLength = transactions.length;
    
    transactions = transactions.filter((t) => t.id !== id);

    if (transactions.length === initialLength) {
      logger.error(`削除対象が見つかりません (ID: ${id})`);
      return res.status(404).json({ error: "Not Found" });
    }

    logger.debug(`削除成功 (ID: ${id})`);
    res.status(204).send();

  } catch (err) {
    logger.error("DELETE処理中にエラーが発生", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;