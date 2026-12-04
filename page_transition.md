# 京葉線アプリのページ遷移図

```mermaid
flowchart TD
    A["一覧 /keiyo2"] -->|駅名をクリック| B["詳細 /keiyo2/:number"]
    B -->|一覧に戻る| A
    A -->|追加| C["GET /keiyo2/create"]
    C -->|リダイレクト| D["入力 /public/keiyo2_new.html"]
    D -->|登録| E["POST /keiyo2_add"]
    E -->|一覧へ| A
    B -->|編集| F["編集 /keiyo2/edit/:number"]
    F -->|更新| G["POST /keiyo2/update/:number"]
    G -->|一覧へ| A
    F -->|詳細に戻る| B
    B -->|削除| H["GET /keiyo2/delete/:number"]
    H -->|削除後、一覧へ| A
```

numberは駅のIDではなく、配列の位置を表す。
削除は詳細画面から実行する。