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

app.listen(8080, () => console.log("Example app listening on port 8080!"));

app.use("/public", express.static(__dirname + "/public"));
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

app.use("/public", express.static(__dirname + "/public"));
let mh = [
  { id: 1, code: "MH", name: "リオレウス" },
  { id: 2, code: "MHG", name: "リオレウス亜種" },
  { id: 3, code: "MHP", name: "リオレウス" },
  { id: 4, code: "MH2", name: "クシャルダオラ" },
  { id: 5, code: "MHP2nd", name: "ティガレックス" },
  { id: 6, code: "MHP2ndG", name: "ナルがクルガ" },
  { id: 7, code: "MH3rd", name: "ラギアクルス" },
  { id: 8, code: "MHP3", name: "ジンオウガ" },
  { id: 9, code: "MH3G", name: "ブラキディオス" },
  { id: 10, code: "MH4", name: "ゴア・マガラ" },
  { id: 11, code: "MH4G", name: "セルレギオス" },
  { id: 12, code: "MHX", name: "ディノバルド" },
  { id: 13, code: "MHXX", name: "バルファルク" },
  { id: 14, code: "MHWORLD", name: "ネルギガンテ" },
  { id: 15, code: "MHW:ICEBORNE", name: "イヴェルカーナ" },
  { id: 16, code: "MRISE", name: "マガイマガド" },
  { id: 17, code: "MHR:SUNBRAKE", name: "メル・ゼナ" },
  { id: 18, code: "MHWILDS", name: "アルシュベルド" }
];

app.get(["/MHmain", "/monsters"], (req, res) => {
  res.render("MH", { data: mh });
});

app.get(["/MHmain_form", "/monsters/create"], (req, res) => {
  res.sendFile(__dirname + "/public/MHmain_add.html");
});

app.get("/monsters/:number", (req, res) => {
  const number = req.params.number;
  if (!/^\d+$/.test(number) || !mh[Number(number)]) {
    return res.status(404).send("指定されたモンスターはありません。");
  }

  res.render("monster_detail", { monster: mh[Number(number)], number });
});

app.get("/monsters/edit/:number", (req, res) => {
  const number = req.params.number;
  const monster = mh[Number(number)];
  if (!/^\d+$/.test(number) || !monster) {
    return res.status(404).send("指定されたモンスターはありません。");
  }

  res.render("monster_edit", { monster, number });
});

app.post("/monsters/update/:number", (req, res) => {
  const number = req.params.number;
  const monster = mh[Number(number)];
  if (!/^\d+$/.test(number) || !monster) {
    return res.status(404).send("指定されたモンスターはありません。");
  }

  const { code, name } = req.body || {};
  if (typeof code !== "string" || !code.trim() ||
      typeof name !== "string" || !name.trim()) {
    return res.status(400).send("作品名とモンスター名を入力してください。");
  }

  monster.code = code.trim();
  monster.name = name.trim();
  res.redirect("/monsters");
});

app.get("/monsters/delete/:number", (req, res) => {
  const number = req.params.number;
  const monster = mh[Number(number)];
  if (!/^\d+$/.test(number) || !monster) {
    return res.status(404).send("指定されたモンスターはありません。");
  }

  res.render("monster_delete", { monster, number });
});

app.post("/monsters/delete/:number", (req, res) => {
  const number = req.params.number;
  const monster = mh[Number(number)];
  if (!/^\d+$/.test(number) || !monster) {
    return res.status(404).send("指定されたモンスターはありません。");
  }
  if (req.body?.id !== String(monster.id)) {
    return res.status(409).send("一覧が変わりました。一覧を開き直してから削除してください。");
  }

  mh.splice(Number(number), 1);
  res.redirect("/monsters");
});

app.get("/MHmain_add", (req, res) => {
  res.redirect("/monsters/create");
});

let nextMonsterId = Math.max(0, ...mh.map(monster => monster.id)) + 1;

app.post("/monsters", (req, res) => {
  const { code, name } = req.body || {};
  if (typeof code !== "string" || !code.trim() ||
      typeof name !== "string" || !name.trim()) {
    return res.status(400).send("作品名とモンスター名を入力してください。");
  }

  mh.push({ id: nextMonsterId, code: code.trim(), name: name.trim() });
  nextMonsterId += 1;
  res.redirect("/monsters");
});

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

app.get("/weapons", (req, res) => {
  res.render("weapon_list", { weapons });
});

app.get("/weapons/create", (req, res) => {
  res.sendFile(__dirname + "/public/weapon_add.html");
});

app.get("/weapons/:number", (req, res) => {
  const number = req.params.number;
  const weapon = weapons[Number(number)];
  if (!/^\d+$/.test(number) || !weapon) {
    return res.status(404).send("指定された武器種はありません。");
  }

  res.render("weapon_detail", { weapon, number });
});

app.get("/weapons/edit/:number", (req, res) => {
  const number = req.params.number;
  const weapon = weapons[Number(number)];
  if (!/^\d+$/.test(number) || !weapon) {
    return res.status(404).send("指定された武器種はありません。");
  }

  res.render("weapon_edit", { weapon, number });
});

function readWeaponForm(body) {
  const { name, category, description } = body || {};
  if (typeof name !== "string" || !name.trim() ||
      (category !== "近接" && category !== "遠距離") ||
      typeof description !== "string" || !description.trim()) {
    return null;
  }

  return { name: name.trim(), category, description: description.trim() };
}

let nextWeaponId = Math.max(0, ...weapons.map(weapon => weapon.id)) + 1;

app.post("/weapons", (req, res) => {
  const fields = readWeaponForm(req.body);
  if (!fields) {
    return res.status(400).send("武器種名と特徴を入力し、分類を選んでください。");
  }

  weapons.push({ id: nextWeaponId, ...fields });
  nextWeaponId += 1;
  res.redirect("/weapons");
});

app.post("/weapons/update/:number", (req, res) => {
  const number = req.params.number;
  const weapon = weapons[Number(number)];
  if (!/^\d+$/.test(number) || !weapon) {
    return res.status(404).send("指定された武器種はありません。");
  }

  const fields = readWeaponForm(req.body);
  if (!fields) {
    return res.status(400).send("武器種名と特徴を入力し、分類を選んでください。");
  }

  weapon.name = fields.name;
  weapon.category = fields.category;
  weapon.description = fields.description;
  res.redirect("/weapons");
});

app.get("/weapons/delete/:number", (req, res) => {
  const number = req.params.number;
  const weapon = weapons[Number(number)];
  if (!/^\d+$/.test(number) || !weapon) {
    return res.status(404).send("指定された武器種はありません。");
  }

  res.render("weapon_delete", { weapon, number });
});

app.post("/weapons/delete/:number", (req, res) => {
  const number = req.params.number;
  const weapon = weapons[Number(number)];
  if (!/^\d+$/.test(number) || !weapon) {
    return res.status(404).send("指定された武器種はありません。");
  }
  if (req.body?.id !== String(weapon.id)) {
    return res.status(409).send("一覧が変わりました。一覧を開き直してから削除してください。");
  }

  weapons.splice(Number(number), 1);
  res.redirect("/weapons");
});

const games = [
  {
    id: 1,
    name: "モンスターハンター：ワールド",
    genre: "ハンティングアクション",
    platform: "PS4、Xbox One（海外版）、PC",
    description: "新大陸の調査団に加わり、各地の生態系を調べながら大型モンスターを狩猟する。"
  },
  {
    id: 2,
    name: "モンスターハンターライズ",
    genre: "ハンティングアクション",
    platform: "Nintendo Switch、PS4、PS5、Xbox One、Xbox Series X/S、PC",
    description: "カムラの里を拠点に、翔蟲を使って高低差のある地形を移動しながら狩猟する。"
  },
  {
    id: 3,
    name: "モンスターハンターワイルズ",
    genre: "ハンティングアクション",
    platform: "PS5、Xbox Series X/S、PC、Nintendo Switch 2",
    description: "禁足地を調査し、天候や環境の変化に合わせてモンスターを追う。"
  },
  { id: 4, name: "モンスターハンター", genre: "ハンティングアクション", platform: "PS2", description: "ココット村を拠点に狩りへ出かけるシリーズ第1作。オンラインでは仲間と協力して狩猟できた。" },
  { id: 5, name: "モンスターハンターG", genre: "ハンティングアクション", platform: "PS2、Wii", description: "初代をもとに、G級クエストや通常種と異なるモンスターを加えた作品。" },
  { id: 6, name: "モンスターハンターポータブル", genre: "ハンティングアクション", platform: "PSP", description: "携帯機で狩猟できる最初のシリーズ作品。近くにいるプレイヤーと通信して狩りに出られる。" },
  { id: 7, name: "モンスターハンター2（ドス）", genre: "ハンティングアクション", platform: "PS2", description: "ジャンボ村を拠点に狩猟する作品。季節や昼夜によって、フィールドの環境や出会うモンスターが変化する。" },
  { id: 8, name: "モンスターハンターポータブル 2nd", genre: "ハンティングアクション", platform: "PSP", description: "雪に囲まれたポッケ村を拠点に、ティガレックスなどの大型モンスターに挑む。" },
  { id: 9, name: "モンスターハンターポータブル 2nd G", genre: "ハンティングアクション", platform: "PSP、iOS", description: "ポータブル 2ndを拡張し、G級クエストや、一人での狩りを手伝うオトモアイルーを追加した作品。" },
  { id: 10, name: "モンスターハンター3（トライ）", genre: "ハンティングアクション", platform: "Wii", description: "モガの村を拠点とし、陸上に加えて水中でもラギアクルスなどのモンスターと戦える。" },
  { id: 11, name: "モンスターハンターポータブル 3rd", genre: "ハンティングアクション", platform: "PSP、PS3（HD Ver.）", description: "温泉のあるユクモ村で狩りの準備をし、ジンオウガなどを相手に狩猟する。" },
  { id: 12, name: "モンスターハンター3（トライ）G", genre: "ハンティングアクション", platform: "Nintendo 3DS、Wii U（HD Ver.）", description: "トライの水中戦を引き継ぎ、G級クエストやブラキディオスが登場する作品。" },
  { id: 13, name: "モンスターハンター4", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "キャラバンで各地を巡る。段差からのジャンプ攻撃を使い、大型モンスターに乗ることができる。" },
  { id: 14, name: "モンスターハンター4G", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "モンスターハンター4を拡張し、G級クエストやセルレギオスを加えた作品。" },
  { id: 15, name: "モンスターハンタークロス", genre: "ハンティングアクション", platform: "Nintendo 3DS", description: "狩猟スタイルと狩技の組み合わせで、同じ武器種でも立ち回りを変えられる。" },
  { id: 16, name: "モンスターハンターダブルクロス", genre: "ハンティングアクション", platform: "Nintendo 3DS、Nintendo Switch", description: "クロスを拡張した作品。G級クエストと新しい狩猟スタイルが加わり、バルファルクなどが登場する。" },
  { id: 17, name: "モンスターハンターワールド：アイスボーン", genre: "ハンティングアクション（大型拡張）", platform: "PS4、Xbox One（海外版）、PC", description: "ワールドの大型拡張。雪と氷に覆われた地域を調査し、マスターランクのクエストに挑む。" },
  { id: 18, name: "モンスターハンターライズ：サンブレイク", genre: "ハンティングアクション（大型拡張）", platform: "Nintendo Switch、PS4、PS5、Xbox One、Xbox Series X/S、PC", description: "ライズの大型拡張。観測拠点エルガドを拠点に、メル・ゼナなどが登場するマスターランクの狩りへ向かう。" }
];

let nextGameId = Math.max(0, ...games.map(game => game.id)) + 1;

function readGameForm(body) {
  const { name, genre, platform, description } = body || {};
  if (![name, genre, platform, description].every(value =>
    typeof value === "string" && value.trim()
  )) {
    return null;
  }

  return {
    name: name.trim(),
    genre: genre.trim(),
    platform: platform.trim(),
    description: description.trim()
  };
}

app.get("/games", (req, res) => {
  res.render("game_list", { games });
});

app.get("/games/create", (req, res) => {
  res.render("game_form", {
    game: { name: "", genre: "", platform: "", description: "" },
    action: "/games",
    back: "/games",
    editing: false
  });
});

app.get("/games/:number", (req, res) => {
  const number = req.params.number;
  const game = games[Number(number)];
  if (!/^\d+$/.test(number) || !game) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }

  res.render("game_detail", { game, number });
});

app.post("/games", (req, res) => {
  const fields = readGameForm(req.body);
  if (!fields) {
    return res.status(400).send("作品名・ジャンル・対応機種・概要を入力してください。");
  }

  games.push({ id: nextGameId, ...fields });
  nextGameId += 1;
  res.redirect("/games");
});

app.get("/games/edit/:number", (req, res) => {
  const number = req.params.number;
  const game = games[Number(number)];
  if (!/^\d+$/.test(number) || !game) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }

  res.render("game_form", {
    game,
    action: "/games/update/" + number,
    back: "/games/" + number,
    editing: true
  });
});

app.post("/games/update/:number", (req, res) => {
  const number = req.params.number;
  const game = games[Number(number)];
  if (!/^\d+$/.test(number) || !game) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }
  if (req.body?.id !== String(game.id)) {
    return res.status(409).send("一覧が変わりました。一覧を開き直してから編集してください。");
  }

  const fields = readGameForm(req.body);
  if (!fields) {
    return res.status(400).send("作品名・ジャンル・対応機種・概要を入力してください。");
  }

  Object.assign(game, fields);
  res.redirect("/games");
});

app.get("/games/delete/:number", (req, res) => {
  const number = req.params.number;
  const game = games[Number(number)];
  if (!/^\d+$/.test(number) || !game) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }

  res.render("game_delete", { game, number });
});

app.post("/games/delete/:number", (req, res) => {
  const number = req.params.number;
  const game = games[Number(number)];
  if (!/^\d+$/.test(number) || !game) {
    return res.status(404).send("指定されたゲーム作品はありません。");
  }
  if (req.body?.id !== String(game.id)) {
    return res.status(409).send("一覧が変わりました。一覧を開き直してから削除してください。");
  }

  games.splice(Number(number), 1);
  res.redirect("/games");
});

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

app.post("/keiyo2_add", (req, res) => {
  const { code, name, change, passengers, distance } = req.body;
  if (typeof code !== "string" || !code.trim() ||
      typeof name !== "string" || !name.trim() ||
      typeof passengers !== "string" || !passengers.trim() ||
      typeof distance !== "string" || !distance.trim() ||
      !Number.isInteger(Number(passengers)) || Number(passengers) < 0 ||
      !Number.isFinite(Number(distance)) || Number(distance) < 0 ||
      (change !== undefined && typeof change !== "string")) {
    return res.status(400).send("入力内容を確認してください。乗降客数は0以上の整数、距離は0以上の数値です。");
  }
  station2.push({
    id: station2.length + 1, code: code.trim(), name: name.trim(),
    change: change || "", passengers: Number(passengers), distance: Number(distance)
  });
  res.redirect("/keiyo2");
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect("/public/keiyo2_new.html");
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;

  if (!/^\d+$/.test(number) || !station2[Number(number)]) {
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
  if (!/^\d+$/.test(number) || !station2[Number(number)]) {
    return res.status(404).send("指定された駅はありません。");
  }
  res.render("keiyo2_detail", {
    id: Number(number),
     data: station2[Number(number)] });
});

app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;

  if (!/^\d+$/.test(number) || !station2[Number(number)]) {
    return res.status(404).send("指定された駅はありません。");
  }

  station2[Number(number)].code = req.body.code;
  station2[Number(number)].name = req.body.name;
  station2[Number(number)].change = req.body.change;
  station2[Number(number)].passengers = Number(req.body.passengers);
  station2[Number(number)].distance = Number(req.body.distance);

  res.redirect("/keiyo2");
});

app.get("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;

  if (!/^\d+$/.test(number) || !station2[Number(number)]) {
    return res.status(404).send("指定された駅はありません。");
  }

  station2.splice(Number(number), 1);

  res.redirect("/keiyo2");
});
