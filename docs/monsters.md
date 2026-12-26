# 開発者向け仕様書　看板モンスター一覧

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## データ構造

各作品のパッケージに描かれた看板モンスターを管理する．サーバの配列 `mh` に初期データ18件を格納する．

| 項目 | 型 | 内容 |
| --- | --- | --- |
| `id` | 数値 | 自動発行する登録番号 |
| `code` | 文字列 | 作品名の略称 |
| `name` | 文字列 | 看板モンスター名（重複可） |

## ページ遷移

```mermaid
flowchart TD
  L[一覧] -->|看板モンスターを追加する| C[追加画面]
  C -->|登録／一覧に戻る| L
  L -->|モンスター名を押す| D[詳細]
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
| GET | `/monsters` | ID，作品名の略称，看板モンスター名を一覧表示する |
| GET | `/monsters/:number` | 指定した1件の全項目を表示する |
| GET | `/monsters/create` | 空の登録フォームを表示する |
| POST | `/monsters` | 新しいIDを付けて配列の末尾に追加し，一覧に戻る |
| GET | `/monsters/edit/:number` | 現在の値を編集フォームに表示する |
| PUT | `/monsters/:number` | IDを保持して内容を更新する |
| POST | `/monsters/update/:number` | JavaScript無効時にIDを保持して内容を更新する |
| GET | `/monsters/delete/:number` | 削除する作品名の略称と看板モンスター名を表示する |
| DELETE | `/monsters/:number` | 指定した1件を削除する |
| POST | `/monsters/delete/:number` | JavaScript無効時に指定した1件を削除する |

PUT・DELETEを使うため，`preventDefault()` でフォームの通常送信を止め，`fetch` で送信する．`FormData` でIDと入力値を取得し，値に含まれる「&」や「+」を正しく送るために `URLSearchParams` で符号化する．成功時はJSONで受け取った一覧のURLに移動する．

## 入力と対象の確認

- 入力欄はすべて必須．未入力や空白のみの場合は登録・更新せず，入力を促す．
- `number` は0から始まる配列の位置を示す．該当するデータがなければ404を返す．
- 更新・削除時にフォームのIDと対象のIDが異なる場合は，処理を中止し，一覧を開き直すよう案内する．

## 参考資料

[ファミ通の歴代パッケージと看板モンスターの紹介](https://www.famitsu.com/article/202502/34528)
