import { Router, Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { logger } from "../utils/logger";

const router = Router();

// Types 定義
export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  date: string;
  title: string;
  amount: number;
  type: TransactionType;
}

// Validation
const validateTransaction = (data: any): string[] => {
  const errors: string[] = [];
  if (!data.title?.trim()) errors.push("タイトル必須");
  if (typeof data.amount !== "number" || isNaN(data.amount)) errors.push("金額は数値必須");
  if (!["income", "expense"].includes(data.type)) errors.push("タイプ不正");
  if (!data.date) errors.push("日付必須");
  return errors;
};

// ========================
// 一覧取得
// ========================
router.get("/", async (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);

  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { id: "desc" }
    });

    res.json(transactions);
  } catch (err) {
    logger.error("GET処理中にエラー", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ========================
// 新規登録
// ========================
router.post("/", async (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);

  try {
    if (req.body.title === "crash") {
      throw new Error("システム障害のテストです");
    }

    const errorMessages = validateTransaction(req.body);

    if (errorMessages.length > 0) {
      logger.error("バリデーション失敗", errorMessages);
      return res.status(400).json({
        error: "Validation Failed",
        details: errorMessages
      });
    }

    const { title, amount, type, date } = req.body;

    const newTransaction = await prisma.transaction.create({
      data: {
        title: title.trim(),
        amount,
        type,
        date
      }
    });

    logger.debug("登録完了", newTransaction);

    res.status(201).json(newTransaction);

  } catch (err) {
    logger.error("POST処理中に予期せぬエラー", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ========================
// 削除
// ========================
router.delete("/:id", async (req: Request, res: Response) => {
  logger.access(req.method, req.originalUrl);

  try {
    const id = parseInt(req.params.id as string);

    await prisma.transaction.delete({
      where: { id }
    });

    logger.debug(`削除成功 (ID: ${id})`);

    res.status(204).send();

  } catch (err) {
    logger.error("DELETE処理中エラー", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;