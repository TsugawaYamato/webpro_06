# 管理者向け仕様書

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## 導入と起動

動作確認環境はmacOS，Node.js v26.12.1，npm 11.20.0，Express 4.22.3，EJS 3.1.10．

GitとNode.jsを用意し，初回は次のコマンドを実行する．

```sh
git clone https://github.com/TsugawaYamato/webpro_06.git
cd webpro_06
npm install
node app5.js
```

起動後，同じパソコンで[看板モンスター一覧](http://localhost:8080/monsters)，[武器種一覧](http://localhost:8080/weapons)，[ゲーム作品一覧](http://localhost:8080/games)を開く．

## 停止と再起動

起動したターミナルで `Control+C` を押す．再起動時は `webpro_06` で `node app5.js` を実行する．

## 起動時のエラー

| エラー | 対処 |
| --- | --- |
| `Cannot find module` | `webpro_06` で `npm install` を実行する |
| `EADDRINUSE` | 8080番の使用状況を確認し，自分が起動したサーバがあれば停止する |
| `Failed to lookup view` | 起動したディレクトリに `views` があるか確認する |

## 制約

データはメモリ上に保存し，再起動時に初期状態に戻る．同じIDを複数人が編集した場合は，最後の更新が反映される．削除や再起動後は一覧から対象を選び直す．
