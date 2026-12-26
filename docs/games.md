# 開発者向け仕様書　ゲーム作品一覧

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## データ構造

作品ごとにジャンル，対応機種，概要を管理する．サーバの配列 `games` に初期データ18件を国内発売日順に格納する．

| 項目 | 型 | 内容 |
| --- | --- | --- |
| `id` | 数値 | 自動発行する登録番号 |
| `name` | 文字列 | 作品名 |
| `genre` | 文字列 | ジャンル |
| `platform` | 文字列 | 対応機種（複数の機種を1つの文字列で保存） |
| `description` | 文字列 | 作品の概要 |

## ページ遷移

```mermaid
flowchart TD
  L[一覧] -->|ゲーム作品を追加する| C[追加画面]
  C -->|登録／一覧に戻る| L
  L -->|作品名を押す| D[詳細]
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
| GET | `/games` | ID，作品名，ジャンル，対応機種を一覧表示する |
| GET | `/games/:number` | 指定した1件の全項目を表示する |
| GET | `/games/create` | 空の登録フォームを表示する |
| POST | `/games` | 新しいIDを付けて配列の末尾に追加し，一覧に戻る |
| GET | `/games/edit/:number` | 現在の値を編集フォームに表示する |
| PUT | `/games/:number` | IDを保持して内容を更新する |
| POST | `/games/update/:number` | JavaScript無効時にIDを保持して内容を更新する |
| GET | `/games/delete/:number` | 削除する作品名を表示する |
| DELETE | `/games/:number` | 指定した1件を削除する |
| POST | `/games/delete/:number` | JavaScript無効時に指定した1件を削除する |

PUT・DELETEを使うため，`preventDefault()` でフォームの通常送信を止め，`fetch` で送信する．`FormData` でIDと入力値を取得し，値に含まれる「&」や「+」を正しく送るために `URLSearchParams` で符号化する．成功時はJSONで受け取った一覧のURLに移動する．

## 入力と対象の確認

- 入力欄はすべて必須．未入力や空白のみの場合は登録・更新せず，入力を促す．
- `number` は0から始まる配列の位置を示す．該当するデータがなければ404を返す．
- 更新・削除時にフォームのIDと対象のIDが異なる場合は，処理を中止し，一覧を開き直すよう案内する．

## 参考資料

[カプコンのシリーズ史](https://www.capcom.co.jp/ir/data/oar/2024/mh20th.html) ／ [タイトル別データ](https://www.capcom.co.jp/ir/english/business/million.html) ／ [ワイルズの対応機種](https://www.capcom.co.jp/ir/news/html/260910.html) ／ [歴代作品の紹介](https://www.famitsu.com/article/202502/34528)
