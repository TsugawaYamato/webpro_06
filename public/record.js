"use strict";

const form = document.querySelector("form");

// 新規登録は通常のPOSTのまま，更新と削除だけをfetchで送信する．
if (form.dataset.method) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const params = {
      method: form.dataset.method,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form))
    };
    fetch(form.dataset.url, params)
      .then((response) => response.json())
      .then((result) => {
        if (result.error) {
          window.alert(result.error);
        } else {
          window.location.href = result.list;
        }
      })
      .catch(() => {
        window.alert("通信結果を確認できませんでした．一覧を開き直してください．");
      });
  });
}
