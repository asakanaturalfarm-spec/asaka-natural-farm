# 安積自然農園 — 公式サイト（静的ホーム）

トップページ（`index.html`）1枚構成の静的サイトです。

## 構成

| パス | 役割 |
|------|------|
| `index.html` | トップページ |
| `home.css` | トップ専用スタイル |
| `fonts/` | NIS Tak（`NIS_TAK.otf`） |
| `image/` | 写真・ロゴ |
| `vercel.json` | Vercel デプロイ設定（ヘッダー・キャッシュ） |
| `robots.txt` / `sitemap.xml` | SEO |

## 最新ニュース（FV）

FV 下部のお知らせ1件は、[note の RSS](https://note.com/asaka_natural/rss) から自動取得して表示します。

| パス | 役割 |
|------|------|
| `api/latest-note.js` | Vercel サーバーレス関数（RSS 取得・JSON 返却） |
| `js/hero-news.js` | フロント側で API を呼び出し、`.hero-news` を更新 |

RSS は最大1時間キャッシュされます。取得に失敗した場合は note プロフィールへのリンクを表示します。

## おすすめの野菜（BASE）

「おすすめの野菜」4枚は、[BASE ショップ](https://asakanatural.base.shop/) の表示順先頭4件から画像・タイトル・商品リンクを自動取得して差し替えます。レイアウト・デザインは変更しません。

| パス | 役割 |
|------|------|
| `api/latest-products.js` | Vercel サーバーレス関数（ショップ HTML 解析・JSON 返却） |
| `js/food-products.js` | フロント側で API を呼び出し、`.home-food-card` を更新 |

取得結果は最大1時間キャッシュされます。失敗時は HTML に書かれた固定表示をそのまま残します。

## GitHub への反映

このフォルダは GitHub リポジトリ（`asakanaturalfarm-spec/asaka-natural-farm`）と直接連携しています。

```bash
git add .
git commit -m "変更内容の説明"
git push origin main
```

## デプロイ

**Vercel** で公開します。`main` ブランチへの push で自動デプロイされます。独自ドメイン `asakanatural.jp` は Vercel の DNS 指示に従って設定します。

## サイトマップ

- `sitemap.xml` … トップ（`https://asakanatural.jp/`）のみ
