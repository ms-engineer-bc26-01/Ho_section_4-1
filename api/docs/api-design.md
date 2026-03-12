# 家計簿アプリ REST API 設計書

## 1. 概要

家計簿アプリにおける収支管理機能を提供するためのREST風APIであります。
JSON形式でデータを送受信をします。

- データ形式: JSON
- ベースURL: http://localhost:4000/api
- ポート番号: 4000（Next.jsとは別ポート）

---

# 2. リソース一覧

- Users：ユーザー情報
- Transactions：収支管理

---

# 3. エンドポイント一覧
## ■ Transactions
| HTTP Method | Endpoint | 説明 |
|-------------|----------|------|
| GET | /transactions | 収支一覧取得 |
| GET | /transactions/:id | 収支単体取得 |
| POST | /transactions | 新規登録 |
| PUT | /transactions/:id | 更新 |
| DELETE | /transactions/:id | 削除 |
---

# 4. データモデル
### Transaction
``json
{
  "id": 1,
  "type": "expense",
  "amount": 1200,
  "memo": "ランチ",
  "date": "2026-02-26"
}


# 5. レスポンス
### ステータスコード
- `200`: 正常なレスポンス
- `201`: 作成成功
- `204`: 削除成功
- `400`:不正なリクエスト
- `404`:リソースなし