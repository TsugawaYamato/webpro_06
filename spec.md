# モンスターハンター データ管理システム仕様書

[ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

| 対象 | 仕様書 |
| --- | --- |
| 利用者 | [看板モンスター一覧の操作方法](docs/user.md) |
| 管理者 | [導入・起動・停止方法](docs/admin.md) |
| 開発者 | [看板モンスター一覧](docs/monsters.md) |
| 開発者 | [武器種一覧](docs/weapons.md) |
| 開発者 | [ゲーム作品一覧](docs/games.md) |

## 入力の確認

同じ欄から複数の値が送られた場合に誤登録を防ぐため，`typeof` で入力が文字列か確認する．入力内容の誤りはHTTP 400，更新・削除時のIDの不一致はHTTP 409で区別する．

## 一覧画面

[看板モンスター](docs/screenshots/monsters.png) ／ [武器種](docs/screenshots/weapons.png) ／ [ゲーム作品](docs/screenshots/games.png)
