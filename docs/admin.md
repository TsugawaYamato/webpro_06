# 管理者向け仕様書

[目次](../spec.md) ／ [ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

## 導入と起動

macOSでNode.js v26.12.1，npm 11.20.0，Express 4.22.3，EJS 3.1.10を使って動作を確認した．

初回はGitとNode.jsを用意し，ターミナルで次のコマンドを順に実行する．

```sh
git clone https://github.com/TsugawaYamato/webpro_06.git
cd webpro_06
npm install
node app5.js
```

サーバが起動したら，同じパソコンのブラウザで[看板モンスター一覧](http://localhost:8080/monsters)，[武器種一覧](http://localhost:8080/weapons)，[ゲーム作品一覧](http://localhost:8080/games)を開く．

## 停止と再起動

サーバを止めるには，起動に使ったターミナルで `Control+C` を押す．再び起動するには，`webpro_06` で `node app5.js` を実行する．

## 起動時のエラー

| エラー | 対処 |
| --- | --- |
| `Cannot find module` | `webpro_06` で `npm install` を実行する |
| `EADDRINUSE` | 8080番の使用状況を確認し，自分が起動したサーバがあれば停止する |
| `Failed to lookup view` | 起動したディレクトリに `views` があるか確認する |

## データの保存と更新

データはメモリ上にのみ保存されるため，サーバを再起動すると初期状態に戻る．複数人が同じデータを編集した場合は，最後に更新した内容が残る．
