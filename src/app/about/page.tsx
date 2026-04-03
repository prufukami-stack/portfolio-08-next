"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

const stats = [
  { number: "25", suffix: "年+", label: "業界経験" },
  { number: "2,000", suffix: "+", label: "ご相談実績" },
  { number: "98", suffix: "%", label: "継続率" },
];

const qualifications = [
  "CFP®（サーティファイド ファイナンシャル プランナー）",
  "1級ファイナンシャル・プランニング技能士",
  "TLC（トータル・ライフ・コンサルタント）",
  "相続診断士",
  "住宅ローンアドバイザー",
];

const achievements = [
  "MDRT Lifetime Member",
  "MDRT COT（Court of the Table）複数回達成",
  "日本FP協会 会員",
  "生命保険協会認定 FP",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-[var(--color-primary)] to-[#0f2847] text-white">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-[0.7rem] tracking-[0.2em] uppercase text-[var(--color-accent-light)] font-semibold mb-2">
              About
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold leading-snug">
              一人ひとりの人生に、
              <br />
              最適な安心を。
            </h1>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto">
          <FadeIn>
            <div className="space-y-5 text-[var(--color-text-light)] text-[0.95rem] leading-loose">
              <p>
                保険・金融業界で25年以上にわたり、個人・法人のお客様の資産形成とリスクマネジメントに携わってまいりました。CFP&reg;（サーティファイド
                ファイナンシャル
                プランナー）として、保険設計にとどまらない総合的なファイナンシャルプランニングをご提供しています。
              </p>
              <p>
                MDRT（Million Dollar Round
                Table）Lifetime Memberとして、グローバル基準の専門性と倫理観を持ち、お客様の人生のあらゆるステージに寄り添うパートナーでありたいと考えています。
              </p>
              <p>
                ライフプラン・相続対策・事業承継・資産運用まで、ワンストップでご相談いただける体制を整えています。
              </p>
            </div>
          </FadeIn>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 mt-12">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="text-center p-6 bg-white rounded-md shadow-sm border border-[var(--color-border)]"
                >
                  <div className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-primary)] leading-tight">
                    {stat.number}
                    <span className="text-base font-normal">{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-[var(--color-text-light)] mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 px-6 bg-[var(--color-bg-alt)]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader label="Credentials" title="資格・実績" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn>
              <div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-[var(--color-accent)] font-semibold mb-4 pb-2 border-b border-[var(--color-border)]">
                  保有資格
                </h3>
                <ul className="space-y-3">
                  {qualifications.map((q) => (
                    <li
                      key={q}
                      className="text-[0.9rem] text-[var(--color-text)] pl-5 relative leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-[5px] before:h-[5px] before:bg-[var(--color-accent)] before:rounded-full"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-[var(--color-accent)] font-semibold mb-4 pb-2 border-b border-[var(--color-border)]">
                  業界実績・所属
                </h3>
                <ul className="space-y-3">
                  {achievements.map((a) => (
                    <li
                      key={a}
                      className="text-[0.9rem] text-[var(--color-text)] pl-5 relative leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-[5px] before:h-[5px] before:bg-[var(--color-accent)] before:rounded-full"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
