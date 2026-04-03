# コードレビュー結果 — portfolio-08-next

**レビュー対象:** `src/` 配下の全ソースファイル、`next.config.ts`、ビルド設定
**レビュー日:** 2026-04-03
**レビュアー:** Claude Code (claude-opus-4-6) — Security / Performance / Accessibility 3観点

---

## サマリー

全体的にコードの品質は高く、TypeScript strict mode・セマンティックHTML・最新依存関係など基盤は良好。ただし以下の3領域に改善点がある:

- **セキュリティ**: XSSリスクなし・機密データ漏洩なし。セキュリティヘッダー未設定とフォーム送信未実装が主な懸念
- **パフォーマンス**: 全ページが不要に`"use client"`化、フォントsubsetting不足、アニメーション過多によりCore Web Vitalsに悪影響
- **アクセシビリティ**: コントラスト比不足（フッター・ヒーロー）、フォーカスインジケーター欠落、`prefers-reduced-motion`未対応

---

## セキュリティレビュー

### Critical

なし（静的サイトとして適切に構成されている）

### Warning

#### SEC-W1: セキュリティヘッダーが未設定

**問題:** CSP、X-Frame-Options、X-Content-Type-Options、Referrer-Policy などのセキュリティヘッダーが一切設定されていない。

**背景:** GitHub Pagesではカスタムヘッダー設定が困難なため、メタタグによる簡易保護を検討すべき。

**推奨:**
```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval';
               style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;
               font-src 'self' data:">
```

また `next.config.ts` に以下を追加（自社サーバー移行時に有効）:
```typescript
poweredByHeader: false,
```

---

#### SEC-W2: `src/app/contact/page.tsx:17-21` — フォーム送信処理が存在しない

`handleSubmit` は `preventDefault()` 後に `setSubmitted(true)` するだけで、データはどこにも送信されない。ユーザーに成功メッセージが表示されるが内容は届かない。

**推奨:** Formspree等の外部サービスか Server Actions で実装。実装時には以下を含めること:
- CSRF トークン検証
- レート制限
- サーバー側入力バリデーション

---

### Suggestion

#### SEC-S1: ESLint セキュリティプラグインの追加

`eslint-plugin-security` を追加し、eval・unsafe regex・child_process 等の検出を自動化することを検討。

#### SEC-S2: GitHub Actions でのセキュリティ監査自動化

CI/CD に `npm audit --audit-level=moderate` ステップを追加し、脆弱性を早期検出。

---

### セキュリティ良好点

- `dangerouslySetInnerHTML` 未使用（XSSリスクなし）
- APIキー・認証情報等の機密データ漏洩なし
- `.gitignore` で `.env*` / `*.pem` を適切に除外
- TypeScript strict mode による型安全性
- `npm audit` で既知脆弱性ゼロ
- 外部リンク・`target="_blank"` の使用なし
- イベントリスナーが cleanup 関数で適切に管理

---

## パフォーマンスレビュー

### Critical

#### PERF-C1: 全ページ・コンポーネントが不要に `"use client"` 化

**対象:**
- `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/contact/page.tsx`
- `src/components/Footer.tsx`, `src/components/SectionHeader.tsx`（これらは state/effect 不使用）

**問題:** 静的エクスポート構成なのに全てが Client Component。ページ固有の `metadata` が設定不可（SEO劣化）、JavaScript バンドルサイズ増大、hydration コスト増加。

**推奨:** `Footer.tsx`・`SectionHeader.tsx` から `"use client"` を削除。各 `page.tsx` はアニメーション部分のみを子 Client Component に分離し、Server Component に戻す。

**予想改善効果:** JavaScript バンドル **30〜40% 削減**

---

#### PERF-C2: CSS バンドルサイズが過大（約860KB）

**内訳:**
- フォント埋め込み CSS: 462KB（Noto Sans JP / Noto Serif JP の Base64）
- Tailwind utility CSS: 370KB
- その他: 28KB

**根本原因:**
1. Google Fonts のフォント subsetting が不適切（`subsets: ["latin"]` のみ）
2. Font weight を5段階指定（300, 400, 500, 600, 700）— 実際に必要なのは2〜3種

**推奨:**
```typescript
const notoSans = Noto_Sans_JP({
  variable: "--font-noto-sans",
  weight: ["400", "700"],
  preload: false,
  display: "swap",
});
```

**予想改善効果:** CSS バンドル **50〜60% 削減**

---

### Warning

#### PERF-W1: `src/components/Header.tsx:22` — スクロールイベントに `passive: true` 未指定

`window.addEventListener("scroll", onScroll)` で passive オプションが未指定。ブラウザのスクロール応答性低下（最大100ms遅延）、INP に悪影響。

**推奨:**
```typescript
window.addEventListener("scroll", onScroll, { passive: true });
```

---

#### PERF-W2: Framer Motion の過度な使用

**問題点:**
- ホームページの SCROLL インジケーターが無限アニメーション（`repeat: Infinity`）→ CPU常時消費
- Services ページで6カードに `whileHover` → ホバー時 layout thrashing の可能性
- `FadeIn` コンポーネントが全セクションで多用 → viewport detection の連続発火

**推奨:** SCROLL インジケーターは CSS animation に置換、`whileHover` は CSS `transition` で代替可能。

---

#### PERF-W3: `src/components/Header.tsx` — React.memo / useMemo / useCallback 未使用

`navItems` 配列が毎レンダリングで再生成され、scroll イベントによる state 更新で全ナビアイテムが再レンダリングされる。

**推奨:**
```typescript
const navItems = useMemo(() => [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
], []);
```

---

### Suggestion

#### PERF-S1: 未使用のデフォルトSVGファイル削除

`public/` に Next.js テンプレートのデフォルト SVG（file.svg, globe.svg, next.svg, vercel.svg, window.svg）が残存。削除推奨。

#### PERF-S2: `next.config.ts` に `reactStrictMode: true` 追加

開発時の潜在的パフォーマンス問題の早期検出に有効。

---

### Core Web Vitals 推定影響

| 指標 | 推定値 | 目標 | 状態 |
|------|--------|------|------|
| LCP | 2.5〜3.5s | <2.5s | Warning |
| INP | 200〜400ms | <200ms | Poor |
| CLS | 0.05〜0.1 | <0.1 | Warning |

---

## アクセシビリティレビュー

### Critical

#### A11Y-C1: `src/components/Footer.tsx:24` — テキストコントラスト比が WCAG AA を大幅に下回る

- `text-white/35`（背景 `#0a1929`）: コントラスト比 **約1.3:1**（要件: 4.5:1）
- `text-white/40`（リンク）: コントラスト比 **約1.4:1**

**推奨:** `text-white/70` 以上に変更

---

#### A11Y-C2: フォーカスインジケーターが明確でない

**対象:** `src/components/Header.tsx` のナビゲーションリンク、ハンバーガーボタン

ホバースタイルはあるが、キーボードフォーカス時の視覚的表示がない。キーボード操作ユーザーは現在位置を視認できない。

**推奨:**
```tsx
className="... focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent)]"
```

---

#### A11Y-C3: `src/app/contact/page.tsx:134-142` — 送信成功メッセージにARIA属性なし

`role="alert"` や `aria-live` がないため、スクリーンリーダーが送信成功を自動通知しない。

**推奨:**
```tsx
<motion.p role="alert" aria-live="polite" aria-atomic="true" ...>
```

---

### Warning

#### A11Y-W1: `src/components/Header.tsx:69-73` — ハンバーガーボタンの ARIA 属性不足

`aria-expanded` がなく、`aria-label` が状態に連動しない。

**推奨:**
```tsx
<button
  aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
  aria-expanded={mobileOpen}
  aria-controls="mobile-nav"
>
```

---

#### A11Y-W2: `src/components/Header.tsx:69` — ハンバーガーボタンのタッチ目標サイズ不足

`p-1`（4px padding）→ 実効サイズ約30×30px。WCAG推奨は44×44px。

**推奨:** `p-2.5` または `p-3` に変更

---

#### A11Y-W3: `src/app/services/page.tsx` — 装飾アイコンに `aria-hidden` なし

Unicode絵文字（☗, ⛨, ⚖ 等）がスクリーンリーダーに読み上げられる可能性。

**推奨:**
```tsx
<div aria-hidden="true">{service.icon}</div>
```

---

#### A11Y-W4: `src/app/contact/page.tsx` — フォーム入力に `autoComplete` 属性なし

WCAG 2.1 SC 1.3.5 により、入力目的が明確な場合は `autocomplete` 設定が推奨。

**推奨:** `autoComplete="name"` / `autoComplete="email"` を追加

---

#### A11Y-W5: `src/app/page.tsx` — ヒーローセクションのテキストコントラスト不足

- `text-white/60`: コントラスト比 約2.8:1（要件: 4.5:1）
- `text-white/70`: コントラスト比 約3.7:1

**推奨:** `text-white/80` 以上に変更

---

### Suggestion

#### A11Y-S1: `prefers-reduced-motion` 未対応

Framer Motion のアニメーションが motion preference に対応していない。前庭障害のあるユーザーに影響。

**推奨:** `useReducedMotion` フックで条件分岐するか、Framer Motion の `MotionConfig` で `reducedMotion="user"` を設定。

---

#### A11Y-S2: スキップナビゲーションリンクの追加

キーボードユーザーがヘッダーナビゲーションをスキップしてメインコンテンツに移動する手段がない。

**推奨:**
```tsx
<a href="#main-content" className="sr-only focus:not-sr-only">
  メインコンテンツへスキップ
</a>
```

---

#### A11Y-S3: 英語テキストに `lang="en"` 属性

ページ言語は `ja` だが、英語テキスト（"Financial Planning & Insurance" 等）に `lang="en"` が未設定。

---

#### A11Y-S4: `src/app/page.tsx:66-72` — スクロールインジケーターに `aria-hidden` 未設定

純粋に装飾的な "SCROLL" テキストがスクリーンリーダーに読み上げられる。`aria-hidden="true"` を追加すべき。

---

#### A11Y-S5: `src/app/layout.tsx` — `<html>` に `suppressHydrationWarning` 追加推奨

ブラウザ拡張機能による DOM 属性変更で hydration warning が発生する場合がある。

---

### アクセシビリティ良好点

- `<html lang="ja">` が正しく設定
- セマンティック HTML（header, main, footer, section, nav, ul, li）が適切
- フォームの `<label>` が全て正しく関連付け
- 見出し階層が正しい（h1 は各ページ1つ）
- `<blockquote>` の適切な使用

---

## 優先度別改善リスト

### Phase 1: 即時対応（1〜2日）

| # | 項目 | 領域 | 難易度 |
|---|------|------|--------|
| 1 | page.tsx から `"use client"` 除去 + Client Component 分離 | Perf/SEO | Medium |
| 2 | フッターのコントラスト比修正 | A11y | Easy |
| 3 | フォーカスインジケーター追加 | A11y | Easy |
| 4 | フォーム送信メッセージに ARIA 属性追加 | A11y | Easy |
| 5 | Scroll event に `passive: true` 追加 | Perf | Easy |

### Phase 2: 次回更新時（2〜3日）

| # | 項目 | 領域 | 難易度 |
|---|------|------|--------|
| 6 | フォント subsetting 最適化 | Perf | Easy |
| 7 | ハンバーガーボタン ARIA 属性補完 | A11y | Easy |
| 8 | フォーム送信機能の実装 | Sec/UX | Medium |
| 9 | セキュリティヘッダー（メタタグ）追加 | Sec | Easy |
| 10 | `prefers-reduced-motion` 対応 | A11y | Medium |

### Phase 3: 品質向上（検討）

| # | 項目 | 領域 | 難易度 |
|---|------|------|--------|
| 11 | Framer Motion の CSS animation 置換 | Perf | Hard |
| 12 | スキップナビゲーションリンク追加 | A11y | Easy |
| 13 | OGP / Twitter Card メタデータ追加 | SEO | Easy |
| 14 | ESLint セキュリティプラグイン追加 | Sec | Easy |
| 15 | 未使用 SVG ファイル削除 | Perf | Easy |
