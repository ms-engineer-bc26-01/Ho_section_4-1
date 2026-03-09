import "dotenv/config";
import express from "express";
import cors from "cors";
import transactionsRouter from "./router/transactions";

const app = express();

app.use(cors()); // Next.js(3000) からのアクセスを許可
app.use(express.json()); // JSONを解析できるようにする

app.use("/api/transactions", transactionsRouter);

export default app;