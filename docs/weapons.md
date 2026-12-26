# 開発者向け仕様書　武器種一覧

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## データ構造

武器種ごとに分類と特徴を管理する．サーバの配列 `weapons` に初期データ14件を格納する．

| 項目 | 型 | 内容 |
| --- | --- | --- |
| `id` | 数値 | 自動発行する登録番号 |
| `name` | 文字列 | 武器種名 |
| `category` | 文字列 | 分類（「近接」または「遠距離」と入力） |
| `description` | 文字列 | 武器の特徴 |

## ページ遷移

```mermaid
flowchart TD
  L[一覧] -->|武器種を追加する| C[追加画面]
  C -->|登録／一覧に戻る| L
  L -->|武器種名を押す| D[詳細]
  D -->|一覧に戻る| L
  D -->|編集する| E[編集画面]
  E -->|更新| L
  E -->|詳細に戻る| D
  D -->|削除する| Q[削除確認]
  Q -->|キャンセル| D
  Q -->|削除する| L
```

## HTTPメソッドとリソース

| メソッド | リソース名 | 処理 |
| --- | --- | --- |
| GET | `/weapons` | ID，武器種名，分類を一覧表示する |
| GET | `/weapons/:number` | 指定した1件の全項目を表示する |
| GET | `/weapons/create` | 空の登録フォームを表示する |
| POST | `/weapons` | 新しいIDを付けて配列の末尾に追加し，一覧に戻る |
| GET | `/weapons/edit/:number` | 現在の値を編集フォームに表示する |
| PUT | `/weapons/:number` | IDを保持して内容を更新する |
| POST | `/weapons/update/:number` | JavaScriptが無効な場合に，IDを変えずに更新する |
| GET | `/weapons/delete/:number` | 削除する武器種名と分類を表示する |
| DELETE | `/weapons/:number` | 指定した1件を削除する |
| POST | `/weapons/delete/:number` | JavaScriptが無効な場合に，指定した1件を削除する |

[更新と削除の仕組み](../spec.md#更新と削除の仕組み)

## 入力と対象の確認

分類は「近接」と「遠距離」のどちらかを入力する．

- 空欄や空白だけの項目がある場合は，登録や更新を行わない．
- URLの `number` は配列の先頭を0とした位置を表す．その位置にデータがなければ404を返す．
- フォームのIDとその位置にある武器種のIDが異なる場合は，更新や削除を中止し，一覧を開き直すよう案内する．

## 参考資料

[PlayStationの武器紹介](https://www.playstation.com/ja-jp/games/monster-hunter-wilds/)
