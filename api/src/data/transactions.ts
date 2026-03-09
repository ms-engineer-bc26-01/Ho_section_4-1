import { Transaction } from "../types/transaction";

export let transactions: Transaction[] = [
  {
    id: 1,
    date: "2026-02-26",
    title: "ランチ",
    amount: 1200,  
    type: "expense",
  },
];

export let currentId = 2;