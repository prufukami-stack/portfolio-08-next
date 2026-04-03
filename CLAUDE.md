@AGENTS.md

## プロジェクト概要

深見浩士のポートフォリオサイト。Next.js 16 App Router + Tailwind CSS v4 + Framer Motion。
GitHub Pages にて静的エクスポート (`output: "export"`) でデプロイ。

## Commands

- `npm run dev` — 開発サーバー起動
- `npm run build` — 静的ビルド（`out/` に出力）
- `npm run lint` — ESLint

## コードレビュー指摘事項（2026-04-03）

詳細は [REVIEW.md](./REVIEW.md) を参照。

### Critical（要修正）

1. **全ページに不要な `"use client"`** — page.tsx が全てClient Componentになっており、ページ固有の `metadata` が設定できない（SEO劣化）。Framer Motionを使う部分だけを子コンポーネントに分離し、page.tsx はServer Componentに戻すべき。
2. **コンタクトフォームが未送信** — `handleSubmit` が `preventDefault` するだけで実際の送信処理がない。ユーザーに成功メッセージが表示されるが内容はどこにも届かない。Formspree等の外部サービスか Server Actions で実装が必要。

### Warning（改善推奨）

3. `setTimeout` のクリーンアップ漏れ（contact/page.tsx）
4. ハンバーガーボタンに `aria-expanded` / 状態対応の `aria-label` がない
5. スクロールイベントに `passive: true` 未指定
6. 日本語フォントの `subsets: ["latin"]` — `preload: false` + `display: "swap"` が適切
7. `FadeIn` の `whileInView` で不要な軸リセット

### Suggestion

8. OGP / Twitter Card メタデータの追加
9. `<html>` に `suppressHydrationWarning` 追加
10. フッター `text-white/35` のコントラスト比改善
11. サービスアイコンに `aria-hidden="true"` 追加
12. フォーム入力欄に `autoComplete` 属性追加
13. `basePath` を `NODE_ENV` ではなく環境変数 (`NEXT_PUBLIC_BASE_PATH`) で制御
14. スクロールインジケーターに `aria-hidden="true"` 追加
