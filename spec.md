# モンスターハンター データ管理システム仕様書

[ソースコード（GitHub）](https://github.com/TsugawaYamato/webpro_06)

| 対象 | 仕様書 |
| --- | --- |
| 利用者 | [看板モンスター一覧の操作方法](docs/user.md) |
| 管理者 | [導入・起動・停止方法](docs/admin.md) |
| 開発者 | [看板モンスター一覧](docs/monsters.md) |
| 開発者 | [武器種一覧](docs/weapons.md) |
| 開発者 | [ゲーム作品一覧](docs/games.md) |

## 一覧画面

[看板モンスター](docs/screenshots/monsters.png) ／ [武器種](docs/screenshots/weapons.png) ／ [ゲーム作品](docs/screenshots/games.png)

## 更新と削除の仕組み

3つの一覧では，更新にPUT，削除にDELETEを使う．HTMLのフォームからは直接送れないため，`preventDefault()` で通常の送信を止め，`fetch` でリクエストを送る．

`FormData` でIDと入力値を取り出し，「&」や「+」も正しく送れるように `URLSearchParams` で変換する．処理が成功したら，サーバがJSONで返したURLを開いて一覧に戻る．
