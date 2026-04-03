"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[var(--color-primary)] via-[#0f2847] to-[#1a365d] overflow-hidden">
        <div className="absolute -top-1/2 -right-[20%] w-[80%] h-[200%] bg-[radial-gradient(ellipse,rgba(184,134,11,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-t from-[var(--color-bg)] to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center text-white px-6 relative z-10"
        >
          <span className="inline-block text-xs tracking-[0.2em] uppercase text-[var(--color-accent-light)] border border-[rgba(184,134,11,0.4)] px-5 py-2 rounded-sm mb-8 font-medium">
            Financial Planning & Insurance
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-wider mb-2 leading-tight">
            深見 浩士
          </h1>
          <p className="text-sm md:text-base font-light tracking-[0.15em] text-white/60 mb-6">
            HIROSHI FUKAMI
          </p>
          <p className="text-base md:text-lg text-white/85 mb-2">
            保険・ファイナンシャルプランニング コンサルタント
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-6 px-6 py-3 bg-white/5 border border-white/10 rounded"
          >
            <span className="text-sm tracking-[0.1em] text-[var(--color-accent-light)] font-medium">
              CFP&reg; 認定者
            </span>
            <span className="hidden sm:block w-px h-5 bg-white/20" />
            <span className="sm:hidden w-10 h-px bg-white/20" />
            <span className="text-sm tracking-[0.1em] text-[var(--color-accent-light)] font-medium">
              MDRT Lifetime Member
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] text-white rounded font-medium text-sm tracking-wide transition-all hover:-translate-y-0.5"
            >
              詳しく見る &rarr;
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-36 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40 text-[0.7rem] tracking-[0.1em]"
        >
          <span>SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6 bg-[var(--color-bg-alt)]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader label="Philosophy" title="信念" />

          <FadeIn>
            <blockquote className="font-serif text-lg md:text-xl text-[var(--color-primary)] leading-loose text-center max-w-[700px] mx-auto mb-8 relative py-8">
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-6xl text-[var(--color-accent)] opacity-30 font-serif">
                &ldquo;
              </span>
              お客様の「今」と「未来」の両方を見据え、
              <br />
              数字だけでは語れない安心を届ける。
            </blockquote>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                num: "01",
                title: "傾聴と対話",
                text: "まずはお話をじっくり伺います。ご家族の状況、将来の夢、不安に感じていること。すべてが最適なプランの出発点です。",
              },
              {
                num: "02",
                title: "中立・公正な提案",
                text: "特定の商品ありきではなく、複数の保険会社・金融商品を比較検討し、お客様にとって最善の選択肢をご提示します。",
              },
              {
                num: "03",
                title: "生涯のパートナー",
                text: "ご契約後こそが本当のお付き合いの始まり。ライフステージの変化に合わせた定期的な見直しで、長期的な安心を支えます。",
              },
            ].map((item, i) => (
              <FadeIn key={item.num} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-white p-8 rounded-md shadow-sm border border-[var(--color-border)] transition-shadow hover:shadow-md"
                >
                  <div className="font-serif text-sm text-[var(--color-accent)] font-semibold tracking-[0.1em] mb-3">
                    {item.num}
                  </div>
                  <h3 className="text-base font-semibold text-[var(--color-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[var(--color-primary)] text-white text-center">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-4">
            まずはお気軽にご相談ください
          </h2>
          <p className="text-white/70 text-sm mb-8 max-w-lg mx-auto">
            初回のご相談は無料です。保険の見直し、資産形成、相続対策など、お気軽にお問い合わせください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] text-white rounded font-medium text-sm tracking-wide transition-all hover:-translate-y-0.5"
          >
            お問い合わせ &rarr;
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
