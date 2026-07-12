# Word World

Minecraft風の英語学習ブラウザゲーム（Three.js / 単一HTML / ビルド不要）。

## デプロイ手順（GitHub → Vercel）

### 1. GitHubリポジトリを作成

GitHubで `word-world` という名前のリポジトリを作る（PublicでもPrivateでもOK）。

### 2. このフォルダをpush

```bash
cd <このフォルダ>
git init
git add .
git commit -m "Word World: English learning game"
git branch -M main
git remote add origin https://github.com/Tomofumis/word-world.git
git push -u origin main
```

### 3. Vercelでインポート

1. https://vercel.com → **Add New** → **Project**
2. GitHubの `word-world` リポジトリを選択（**Import**）
3. **Framework Preset: Other**（ビルド設定は何も触らない）
4. **Deploy**

数十秒で `https://word-world-xxxx.vercel.app` が発行される。
以降は `git push` するたびに自動で再デプロイされる。

### 4. 更新するとき

```bash
# index.html を差し替えたら
git add index.html
git commit -m "update"
git push
```

## iPhoneのホーム画面に追加（PWA）

1. Safariで公開URLを開く
2. 共有ボタン → **ホーム画面に追加**
3. アイコンから起動すると**アドレスバーなしの全画面**で遊べる

- オフラインでも動く（Service Workerがキャッシュ）
- 遊んでいる間は**画面が自動でスリープしない**（Wake Lock）
- セーブデータは端末のlocalStorageに保存される

## ファイル構成

| ファイル | 役割 |
|---|---|
| `index.html` | ゲーム本体（これ1つで動く） |
| `manifest.json` | PWA設定（アイコン・全画面表示） |
| `sw.js` | Service Worker（オフライン対応） |
| `icon-192.png` / `icon-512.png` | ホーム画面アイコン |
| `vercel.json` | sw.jsをキャッシュさせない設定 |

## 注意

- Service Workerは**HTTPS必須**（Vercelは自動でHTTPS）。ローカルの `file://` では動かないので、ローカル確認は `python3 -m http.server` などで。
- ゲームを更新したのに古い画面が出る場合は、`sw.js` の `CACHE` を `word-world-v2` のように上げてpushする。
