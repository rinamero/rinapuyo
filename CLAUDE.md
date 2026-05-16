# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

モダンなUI/UXのぷよぷよゲームアプリ。Next.js App Router + TypeScript + Tailwind CSS で構築。

## Commands

```bash
npm run dev      # 開発サーバー起動 (http://localhost:3000)
npm run build    # プロダクションビルド
npm run start    # プロダクションサーバー起動
npm run lint     # ESLint 実行
```

## Stack & Versions

- **Next.js 16.2.6** — App Router 使用。**重要**: トレーニングデータとAPIや規約が異なる可能性がある。コードを書く前に `node_modules/next/dist/docs/` のガイドを確認すること。
- **React 19.2.4** — 新しいフックや並行機能に注意。
- **Tailwind CSS v4** — v3 から破壊的変更あり。`@import "tailwindcss"` 構文を使用（`@tailwind` ディレクティブは廃止）。テーマ拡張は CSS の `@theme` ブロックで行う（`tailwind.config.js` ではなく）。
- **TypeScript** — パスエイリアス `@/*` → `src/*`

## Architecture

```
src/app/          # App Router のルート
  layout.tsx      # ルートレイアウト（フォント・グローバルCSS）
  page.tsx        # トップページ
  globals.css     # Tailwind v4 のインポートとCSS変数定義
```

ゲームロジックはサーバーコンポーネントではなくクライアントコンポーネント（`"use client"`）として実装する。アニメーション・入力ハンドリング・ゲーム状態はすべてクライアント側で管理。

## 要件定義

### ゲーム概要
落ちものパズルゲーム「ぷよぷよ」のWebブラウザ実装。モダンなビジュアルとスムーズなアニメーションを重視する。

### ゲームボード
- サイズ: 6列 × 13行（上部1行は非表示のバッファ）
- ぷよの色: 赤・青・緑・黄・紫の5色
- 消去条件: 同色のぷよが縦横4個以上つながると消える

### 操作仕様
| 操作 | キー |
|------|------|
| 左移動 | `←` / `A` |
| 右移動 | `→` / `D` |
| 左回転 | `Z` |
| 右回転 | `X` / `↑` |
| 高速落下 | `↓` |
| 即時落下 | `Space` |
| ポーズ | `P` / `Esc` |

モバイル対応: スワイプ（移動）・タップ（回転）のタッチ操作をサポート。

### ゲームフロー
1. **スタート画面** — タイトル・スタートボタン・ハイスコア表示
2. **プレイ中** — ぷよペア操作 → 設置 → 消去判定 → 連鎖 → 次ペア落下
3. **ポーズ** — ゲーム一時停止・再開
4. **ゲームオーバー** — 出現位置にぷよが積み上がった時。スコア表示・リトライ

### ぷよペア
- 2個1組で上から落下（軸ぷよ＋従ぷよ）
- 回転: 軸ぷよを中心に従ぷよが4方向に回転
- NEXT表示: 次の1ペアをプレビュー表示

### 消去・連鎖ロジック
1. 設置後、同色4個以上の連結グループを検出（BFS/DFS）
2. 該当グループを消去
3. 消去後に浮いたぷよを落下（重力処理）
4. 再度消去判定 → 連鎖カウントをインクリメント
5. 消去なしで連鎖終了

### スコア計算
```
得点 = (消去ぷよ数 × 10) × 連鎖ボーナス × グループボーナス × 色数ボーナス
```
- 連鎖ボーナス: 1連鎖=0, 2=8, 3=16, 4=32, 5=64, 6=96 …（公式準拠）
- ぷよ数ボーナス: 4個=0, 5=2, 6=3, …
- 色数ボーナス: 1色=0, 2=3, 3=6, 4=12, 5=24

ハイスコアは `localStorage` に保存。

### 落下速度
レベル制なし。一定速度（500ms/マス）で落下。ソフトドロップ時は 50ms/マス。

### UI/UXデザイン方針
- **ビジュアル**: グラスモーフィズム・グラデーション・発光エフェクトを活用したモダンデザイン
- **アニメーション**:
  - ぷよ落下: スムーズな落下トゥイーン
  - 消去: 爆発エフェクト + フェードアウト
  - 連鎖: 連鎖数表示のポップアップ
  - ゲームオーバー: ボード全体のフェードエフェクト
- **レスポンシブ**: PC・タブレット・スマートフォン対応
- **ダークテーマ**: デフォルトはダークモード

### ファイル構成方針
```
src/
  app/
    page.tsx              # ゲームページ（クライアントコンポーネント）
    globals.css           # グローバルスタイル・CSS変数
  components/
    game/
      GameBoard.tsx       # ゲームボード描画
      PuyoCell.tsx        # 個々のぷよセル
      NextPuyo.tsx        # NEXTぷよ表示
      ScorePanel.tsx      # スコア・レベル表示
      GameOverlay.tsx     # スタート/ゲームオーバー画面
  hooks/
    useGameLoop.ts        # ゲームループ（setInterval）
    useKeyboard.ts        # キーボード入力
    useTouch.ts           # タッチ入力
  lib/
    gameLogic.ts          # 消去・連鎖・重力の純粋関数
    score.ts              # スコア計算
    constants.ts          # ボードサイズ・色定義等の定数
  types/
    game.ts               # 型定義（Board, Puyo, GameState 等）
```

### 状態管理
`useReducer` + Context でゲーム状態を一元管理。外部状態管理ライブラリは使用しない。

### 描画方式
CSS Grid によるボード描画（Canvas 不使用）。各セルを DOM 要素として管理し、Tailwind + CSS アニメーションでエフェクトを実装。
