# 📖 FE用語コレクター

基礎情報技術者試験対策のための、**ガチャ形式PWA学習アプリ**です。

## 🎮 特徴

- **ガチャ演出でIT用語を収集** — パックを開封してカードをコレクション
- **160語以上のIT用語** — ハードウェア、ソフトウェア、ネットワーク、セキュリティ、DB、アルゴリズムなど網羅
- **SRS（間隔反復学習）** — SM-2アルゴリズムで効率的に記憶定着
- **PWA対応** — スマホにインストールしてオフラインでも学習可能
- **サウンドエフェクト** — Web Audio APIによる軽量な効果音付き
- **レアリティシステム** — Common / Rare / Epic の3段階

## 🚀 技術スタック

- **フロントエンド**: React + TypeScript + Vite
- **スタイリング**: Tailwind CSS
- **データベース**: Dexie.js (IndexedDB)
- **PWA**: vite-plugin-pwa (Workbox)
- **テスト**: Vitest

## 📦 セットアップ

```bash
npm install
npm run dev
```

## 🌐 デプロイ

Vercelへのデプロイ:
1. [Vercel](https://vercel.com) にGitHubアカウントでログイン
2. 「Import Project」→ このリポジトリを選択
3. Framework Preset: **Vite** を選択
4. 「Deploy」をクリック

## 📱 スマホでの使い方

デプロイ後のURLをスマホのブラウザで開き、「ホーム画面に追加」でPWAとしてインストールできます。
