"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let station = [
  { id: 1, code: "JE01", name: "東京駅" },
  { id: 2, code: "JE07", name: "舞浜駅" },
  { id: 3, code: "JE12", name: "新習志野駅" },
  { id: 4, code: "JE13", name: "幕張豊砂駅" },
  { id: 5, code: "JE14", name: "海浜幕張駅" },
  { id: 6, code: "JE05", name: "新浦安駅" }
];

app.get("/keiyo", (req, res) => {
  res.render("db2", { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;

  let newdata = { id: id, code: code, name: name };
  station.push(newdata);

  res.render("db2", { data: station });
});

// 国内版のパッケージを飾る看板モンスターを作品ごとに記録する。
let mh = [
  { id: 1, code: "MH", name: "リオレウス" },
  { id: 2, code: "MHG", name: "リオレウス亜種" },
  { id: 3, code: "MHP", name: "リオレウス" },
  { id: 4, code: "MH2", name: "クシャルダオラ" },
  { id: 5, code: "MHP2nd", name: "ティガレックス" },
  { id: 6, code: "MHP2ndG", name: "ナルガクルガ" },
  { id: 7, code: "MH3", name: "ラギアクルス" },
  { id: 8, code: "MHP3rd", name: "ジンオウガ" },
  { id: 9, code: "MH3G", name: "ブラキディオス" },
  { id: 10, code: "MH4", name: "ゴア・マガラ" },
  { id: 11, code: "MH4G", name: "セルレギオス" },
  { id: 12, code: "MHX", name: "ディノバルド" },
  { id: 13, code: "MHXX", name: "バルファルク" },
  { id: 14, code: "MHWorld", name: "ネルギガンテ" },
  { id: 15, code: "MHW:Iceborne", name: "イヴェルカーナ" },
  { id: 16, code: "MHRise", name: "マガイマガド" },
  { id: 17, code: "MHR:SUNBREAK", name: "メル・ゼナ" },
  { id: 18, code: "MHWilds", name: "アルシュベルド" }
];

const weapons = [
  { id: 1, name: "大剣", category: "近接", description: "溜め斬りで一撃を狙う武器。" },
  { id: 2, name: "双剣", category: "近接", description: "二本の剣で連続攻撃を繰り出す武器。" },
  { id: 3, name: "スラッシュアックス", category: "近接", description: "斧と剣の形態を切り替えて戦う武器。" },
  { id: 4, name: "弓", category: "遠距離", description: "矢を放ち、相手との距離を調整しながら戦う武器。" },
  { id: 5, name: "ライトボウガン", category: "遠距離", description: "弾を使い分けて離れた位置から攻撃する武器。" },
  { id: 6, name: "太刀", category: "近接", description: "連続斬りで練気を高め、相手の攻撃に合わせて反撃を狙う武器。" },
  { id: 7, name: "片手剣", category: "近接", description: "小回りの利く剣で攻めながら、盾で防御や打撃もできる武器。" },
  { id: 8, name: "ハンマー", category: "近接", description: "溜めた一撃を頭に当てて、モンスターの気絶を狙う打撃武器。" },
  { id: 9, name: "狩猟笛", category: "近接", description: "打撃と演奏を組み合わせ、自分や仲間を強化できる武器。" },
  { id: 10, name: "ランス", category: "近接", description: "大きな盾で攻撃を受け止めながら、槍の突きで反撃する武器。" },
  { id: 11, name: "ガンランス", category: "近接", description: "盾を備えた槍で、突き攻撃と近距離の砲撃を組み合わせる武器。" },
  { id: 12, name: "チャージアックス", category: "近接", description: "剣でためたエネルギーをビンに移し、斧で強力な攻撃を繰り出す武器。" },
  { id: 13, name: "操虫棍", category: "近接", description: "猟虫でエキスを集めて自分を強化し、跳躍からも攻撃できる武器。" },
  { id: 14, name: "ヘビィボウガン", category: "遠距離", description: "動きは重いが、離れた位置から威力の高い射撃を狙える武器。" }
];

const games = [
  { id: 1, name: "モンスターハンター", genre: "ハンティングアクション", platform: "PS2", description: "ココット村を拠点に狩りへ出かけるシリーズ第1作。オンラインでは仲間と協力して狩猟できた。" },
  { id: 2, name: "モンスターハンターG", genre: "ハンティングアクション", platform: "PS2、Wii", description: "初代をもとに、G級クエストや通常種と異なるモンスターを加えた作品。" },
  { id: 3, name: "モンスターハンターポータブル", genre: "ハンティングアクション", platform: "PSP", description: "携帯機で狩猟できる最初のシリーズ作品。近くにいるプレイヤーと通信して狩りに出られる。" },
  { id: 4, name: "モンスターハンター2（ドス）", genre: "ハンティングアクション", platform: "PS2", description: "ジャンボ村を拠点に狩猟する作品。季節や昼夜によって、フィールドの環境や出会うモンスターが変化する。" },
  { id: 5, name: "モンスターハンターポータブル 2nd", genre: "ハンティングアクション", platform: "PSP", description: "雪に囲まれたポッケ村を拠点に、ティガレックスなどの大型モンスターに挑む。" },
  { id: 6, name: "モンスターハンターポータブル 2nd G", genre: "ハンティングアクション", platform: "PSP、iOS", description: "ポータブル 2ndを拡張し、G級クエストや、一人での狩りを手伝うオトモアイルーを追加した作品。" },
  { id: 7, name: "モンスターハンター3（トライ）", genre: "ハンティングアクション", platform: "Wii", description: "モガの村を拠点とし、陸上に加えて水中でもラギアクルスなどのモンスターと戦える。" },
  { id: 8, name: "モンスターハンターポータブル 3rd", genre: "ハンティングアクション", platform: "PSP、PS3（HD Ver.）", description: "温泉のあるユクモ村で狩りの準備をし、ジンオウガなどを相手に狩猟する。" },
  { id: 9, name: "モンスターハンター3（トライ）G", genre: "ハンティングアクション", platform: "Nintendo 3DS、Wii U（HD Ver.）", description: "トライの水中戦を引き継ぎ、G級クエストやブラキディオスが登場する作品。" },
  { id: 10, name: "モンスターハンター4", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "キャラバンで各地を巡る。段差からのジャンプ攻撃を使い、大型モンスターに乗ることができる。" },
  { id: 11, name: "モンスターハンター4G", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "モンスターハンター4を拡張し、G級クエストやセルレギオスを加えた作品。" },
  { id: 12, name: "モンスターハンタークロス", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "狩猟スタイルと狩技の組み合わせで、同じ武器種でも立ち回りを変えられる。" },
  { id: 13, name: "モンスターハンターダブルクロス", genre: "ハンティングアクション", platform: "Nintendo 3DS、Nintendo Switch", description: "クロスを拡張した作品。G級クエストと新しい狩猟スタイルが加わり、バルファルクなどが登場する。" },
  {
    id: 14,
    name: "モンスターハンター：ワールド",
    genre: "ハンティングアクション",
    platform: "PS4、Xbox One、PC",
    description: "新大陸の調査団に加わり、各地の生態系を調べながら大型モンスターを狩猟する。"
  },
  { id: 15, name: "モンスターハンターワールド：アイスボーン", genre: "ハンティングアクション（大型拡張）", platform: "PS4、Xbox One、PC", description: "ワールドの大型拡張。雪と氷に覆われた地域を調査し、マスターランクのクエストに挑む。" },
  {
    id: 16,
    name: "モンスターハンターライズ",
    genre: "ハンティングアクション",
    platform: "Nintendo Switch、PS4、PS5、Xbox One、Xbox Series X/S、PC",
    description: "カムラの里を拠点に、翔蟲を使って高低差のある地形を移動しながら狩猟する。"
  },
  { id: 17, name: "モンスターハンターライズ：サンブレイク", genre: "ハンティングアクション（大型拡張）", platform: "Nintendo Switch、PS4、PS5、Xbox One、Xbox Series X/S、PC", description: "ライズの大型拡張。観測拠点エルガドを拠点に、メル・ゼナなどが登場するマスターランクの狩りへ向かう。" },
  {
    id: 18,
    name: "モンスターハンターワイルズ",
    genre: "ハンティングアクション",
    platform: "PS5、Xbox Series X/S、PC、Nintendo Switch 2",
    description: "禁足地を調査し、天候や環境の変化に合わせてモンスターを追う。"
  }
];

// 作成時だけ番号を進める。削除しても、使ったIDを再発行しない。
let nextMonsterId = mh.length + 1;
let nextWeaponId = weapons.length + 1;
let nextGameId = games.length + 1;

// URLの位置とフォームのIDには，0または先頭が0でない整数を使う．
function validNumber(text) {
  if (!text || !text.length) return false;
  if (text.length > 1 && text[0] == "0") return false;
  for (let c of text) {
    if (c < "0" || c > "9") return false;
  }
  return true;
}

function hasNumber(rows, number) {
  return validNumber(number) && Number(number) < rows.length;
}

// 前後の空白だけを除き，作品名の途中にある空白は残す．
function readText(value) {
  if (!value || !value.length) return "";
  let text = "";
  let spaces = "";
  for (let c of value) {
    if (c == " " || c == "　" || c == "\t" || c == "\n" || c == "\r") {
      if (text != "") spaces += c;
    } else {
      text += spaces + c;
      spaces = "";
    }
  }
  return text;
}

// 通常のフォームには画面を返し，PUT・DELETEには結果をJSONで返す．
function changeError(req, res, message) {
  if (req.method == "POST") return res.send(message);
  res.json({ error: message });
}

function changeDone(req, res, list) {
  if (req.method == "POST") return res.redirect(list);
  res.json({ list: list });
}

// フォームを開いてから配列の位置が変わっていないか確認する．
function checkTarget(rows, req, res) {
  const number = req.params.number;
  const id = req.body.id;
  if (!hasNumber(rows, number)) {
    res.status(404);
    changeError(req, res, "指定されたデータはありません。");
    return false;
  }
  if (!validNumber(id) || Number(id) != rows[number].id) {
    changeError(req, res, "一覧が変わりました。一覧を開き直してください。");
    return false;
  }
  return true;
}

function readMonster(body) {
  const code = readText(body.code);
  const name = readText(body.name);
  if (!code || !name) return null;
  return { code: code, name: name };
}

function readWeapon(body) {
  const name = readText(body.name);
  const category = readText(body.category);
  const description = readText(body.description);
  if (!name || !description) return null;
  if (category != "近接" && category != "遠距離") return null;
  return { name: name, category: category, description: description };
}

function readGame(body) {
  const name = readText(body.name);
  const genre = readText(body.genre);
  const platform = readText(body.platform);
  const description = readText(body.description);
  if (!name || !genre || !platform || !description) return null;
  return { name: name, genre: genre, platform: platform, description: description };
}

app.get("/MHmain", (req, res) => {
  res.redirect("/monsters");
});

app.get("/MHmain_form", (req, res) => {
  res.redirect("/monsters/create");
});

app.get("/MHmain_add", (req, res) => {
  res.redirect("/monsters/create");
});

// 看板モンスターの画面
app.get("/monsters", (req, res) => {
  res.render("MH", { data: mh });
});

app.get("/monsters/create", (req, res) => {
  res.render("monster_edit", {
    monster: { id: "", code: "", name: "" },
    heading: "看板モンスターを追加する", action: "/monsters", button: "登録",
    back: "/monsters", backText: "一覧に戻る"
  });
});

app.get("/monsters/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(mh, number)) {
    return res.status(404).send("指定された看板モンスターはありません。");
  }
  res.render("monster_detail", { monster: mh[number], number: number });
});

app.get("/monsters/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(mh, number)) {
    return res.status(404).send("指定された看板モンスターはありません。");
  }
  res.render("monster_edit", {
    monster: mh[number],
    heading: mh[number].name + "の編集", action: "/monsters/update/" + number, button: "更新",
    back: "/monsters/" + number, backText: "詳細に戻る"
  });
});

app.get("/monsters/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(mh, number)) {
    return res.status(404).send("指定された看板モンスターはありません。");
  }
  res.render("monster_delete", { monster: mh[number], number: number });
});

app.post("/monsters", (req, res) => {
  const row = readMonster(req.body);
  if (!row) return res.send("作品名と看板モンスター名を入力してください。");
  row.id = nextMonsterId;
  nextMonsterId += 1;
  mh.push(row);
  res.redirect("/monsters");
});

function updateMonster(req, res) {
  const number = req.params.number;
  if (!checkTarget(mh, req, res)) return;
  const row = readMonster(req.body);
  if (!row) return changeError(req, res, "作品名と看板モンスター名を入力してください。");
  row.id = mh[number].id;
  mh[number] = row;
  changeDone(req, res, "/monsters");
}

app.put("/monsters/:number", updateMonster);
app.post("/monsters/update/:number", updateMonster);

function deleteMonster(req, res) {
  const number = req.params.number;
  if (!checkTarget(mh, req, res)) return;
  mh.splice(number, 1);
  changeDone(req, res, "/monsters");
}

app.delete("/monsters/:number", deleteMonster);
app.post("/monsters/delete/:number", deleteMonster);

// 武器種の画面
app.get("/weapons", (req, res) => {
  res.render("weapon_list", { weapons: weapons });
});

app.get("/weapons/create", (req, res) => {
  res.render("weapon_edit", {
    weapon: { id: "", name: "", category: "", description: "" },
    heading: "武器種を追加する", action: "/weapons", button: "登録",
    back: "/weapons", backText: "一覧に戻る"
  });
});

app.get("/weapons/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(weapons, number)) {
    return res.status(404).send("指定された武器種はありません。");
  }
  res.render("weapon_detail", { weapon: weapons[number], number: number });
});

app.get("/weapons/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(weapons, number)) {
    return res.status(404).send("指定された武器種はありません。");
  }
  res.render("weapon_edit", {
    weapon: weapons[number],
    heading: weapons[number].name + "の編集", action: "/weapons/update/" + number, button: "更新",
    back: "/weapons/" + number, backText: "詳細に戻る"
  });
});

app.get("/weapons/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(weapons, number)) {
    return res.status(404).send("指定された武器種はありません。");
  }
  res.render("weapon_delete", { weapon: weapons[number], number: number });
});

app.post("/weapons", (req, res) => {
  const row = readWeapon(req.body);
  if (!row) return res.send("武器種名と特徴を入力し，分類には「近接」または「遠距離」を入力してください．");
  row.id = nextWeaponId;
  nextWeaponId += 1;
  weapons.push(row);
  res.redirect("/weapons");
});

function updateWeapon(req, res) {
  const number = req.params.number;
  if (!checkTarget(weapons, req, res)) return;
  const row = readWeapon(req.body);
  if (!row) return changeError(req, res, "武器種名と特徴を入力し，分類には「近接」または「遠距離」を入力してください．");
  row.id = weapons[number].id;
  weapons[number] = row;
  changeDone(req, res, "/weapons");
}

app.put("/weapons/:number", updateWeapon);
app.post("/weapons/update/:number", updateWeapon);

function deleteWeapon(req, res) {
  const number = req.params.number;
  if (!checkTarget(weapons, req, res)) return;
  weapons.splice(number, 1);
  changeDone(req, res, "/weapons");
}

app.delete("/weapons/:number", deleteWeapon);
app.post("/weapons/delete/:number", deleteWeapon);

// ゲーム作品の画面
app.get("/games", (req, res) => {
  res.render("game_list", { games: games });
});

app.get("/games/create", (req, res) => {
  res.render("game_form", {
    game: { id: "", name: "", genre: "", platform: "", description: "" },
    heading: "ゲーム作品を追加する", action: "/games", button: "登録",
    back: "/games", backText: "一覧に戻る"
  });
});

app.get("/games/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(games, number)) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }
  res.render("game_detail", { game: games[number], number: number });
});

app.get("/games/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(games, number)) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }
  res.render("game_form", {
    game: games[number],
    heading: games[number].name + "の編集", action: "/games/update/" + number, button: "更新",
    back: "/games/" + number, backText: "詳細に戻る"
  });
});

app.get("/games/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(games, number)) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }
  res.render("game_delete", { game: games[number], number: number });
});

app.post("/games", (req, res) => {
  const row = readGame(req.body);
  if (!row) return res.send("作品名・ジャンル・対応機種・概要を入力してください。");
  row.id = nextGameId;
  nextGameId += 1;
  games.push(row);
  res.redirect("/games");
});

function updateGame(req, res) {
  const number = req.params.number;
  if (!checkTarget(games, req, res)) return;
  const row = readGame(req.body);
  if (!row) return changeError(req, res, "作品名・ジャンル・対応機種・概要を入力してください。");
  row.id = games[number].id;
  games[number] = row;
  changeDone(req, res, "/games");
}

app.put("/games/:number", updateGame);
app.post("/games/update/:number", updateGame);

function deleteGame(req, res) {
  const number = req.params.number;
  if (!checkTarget(games, req, res)) return;
  games.splice(number, 1);
  changeDone(req, res, "/games");
}

app.delete("/games/:number", deleteGame);
app.post("/games/delete/:number", deleteGame);

let station2 = [
  { id: 1, code: "JE01", name: "東京駅", change: "総武本線，中央線，etc", passengers: 403831, distance: 0 },
  { id: 2, code: "JE02", name: "八丁堀駅", change: "日比谷線", passengers: 31071, distance: 1.2 },
  { id: 3, code: "JE05", name: "新木場駅", change: "有楽町線，りんかい線", passengers: 67206, distance: 7.4 },
  { id: 4, code: "JE07", name: "舞浜駅", change: "舞浜リゾートライン", passengers: 76156, distance: 12.7 },
  { id: 5, code: "JE12", name: "新習志野駅", change: "", passengers: 11655, distance: 28.3 },
  { id: 6, code: "JE17", name: "千葉みなと駅", change: "千葉都市モノレール", passengers: 16602, distance: 39.0 },
  { id: 7, code: "JE18", name: "蘇我駅", change: "内房線，外房線", passengers: 31328, distance: 43.0 }
];

app.get("/keiyo2", (req, res) => {
  res.render("keiyo2", { data: station2 });
});

let nextStationId = station2.length + 1;

function readStation(body) {
  const code = readText(body.code);
  const name = readText(body.name);
  const passengers = readText(body.passengers);
  const distance = readText(body.distance);
  if (!code || !name || !passengers || !distance) return null;
  const people = Number(passengers);
  const km = Number(distance);
  if (!(people >= 0 && people < Infinity && Math.floor(people) == people)) return null;
  if (!(km >= 0 && km < Infinity)) return null;
  return {
    code: code, name: name, change: readText(body.change),
    passengers: people, distance: km
  };
}

app.post("/keiyo2_add", (req, res) => {
  const row = readStation(req.body);
  if (!row) {
    return res.send("入力内容を確認してください。乗降客数は0以上の整数、距離は0以上の数値です。");
  }
  row.id = nextStationId;
  nextStationId += 1;
  station2.push(row);
  res.redirect("/keiyo2");
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect("/public/keiyo2_new.html");
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;

  if (!hasNumber(station2, number)) {
    return res.status(404).send("指定された駅はありません。");
  }

  const detail = station2[Number(number)];

  res.render("keiyo2_edit", {
    id: Number(number),
    data: detail
  });
});

app.get("/keiyo2/:number", (req, res) => {
  const number = req.params.number;
  if (!hasNumber(station2, number)) {
    return res.status(404).send("指定された駅はありません。");
  }
  res.render("keiyo2_detail", {
    id: Number(number),
     data: station2[Number(number)] });
});

app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;

  if (!hasNumber(station2, number)) {
    return res.status(404).send("指定された駅はありません。");
  }

  const row = readStation(req.body);
  if (!row) {
    return res.send("入力内容を確認してください。乗降客数は0以上の整数、距離は0以上の数値です。");
  }
  row.id = station2[number].id;
  station2[number] = row;

  res.redirect("/keiyo2");
});

app.get("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;

  if (!hasNumber(station2, number)) {
    return res.status(404).send("指定された駅はありません。");
  }

  station2.splice(Number(number), 1);

  res.redirect("/keiyo2");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
