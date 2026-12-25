# 開発者向け仕様書　武器種一覧

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## データ構造

武器種ごとに分類と特徴を管理する．サーバの配列 `weapons` に初期データ14件を格納する．

| 項目 | 型 | 内容 |
| --- | --- | --- |
| `id` | 数値 | 自動発行する登録番号 |
| `name` | 文字列 | 武器種名 |
| `category` | 文字列 | 分類（近接・遠距離のいずれか） |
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
| GET | `/weapons/edit/:number` | 現在の値を表示し，分類のラジオボタンに `checked` を付けて選択を維持する |
| POST | `/weapons/update/:number` | IDを保持して内容を更新し，一覧に戻る |
| GET | `/weapons/delete/:number` | 削除する武器種名と分類を表示する |
| POST | `/weapons/delete/:number` | 指定した1件を削除し，一覧に戻る |

## 入力と対象の確認

- 入力欄はすべて必須．空白のみの入力や不正な値には400を返す．
- `number` は0から始まる配列の位置を示す．該当するデータがなければ404を返す．
- 更新・削除時にフォームのIDと対象のIDが異なる場合は，処理を中止して409を返す．

## 参考資料

[PlayStationの武器紹介](https://www.playstation.com/ja-jp/games/monster-hunter-wilds/)
