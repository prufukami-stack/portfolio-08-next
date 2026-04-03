"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

const services = [
  {
    icon: "☗",
    title: "ライフプランニング",
    text: "ご家族構成・収支・資産を包括的に分析し、教育資金・住宅購入・老後資金など、将来の資金計画を策定します。",
  },
  {
    icon: "⛨",
    title: "保険コンサルティング",
    text: "生命保険・医療保険・損害保険の設計・見直し。必要保障額の算出から最適な商品選定まで、トータルにサポートします。",
  },
  {
    icon: "⚖",
    title: "相続・事業承継対策",
    text: "相続税シミュレーション、遺言作成支援、事業承継プランの策定。税理士・弁護士との連携でワンストップ対応。",
  },
  {
    icon: "☷",
    title: "資産運用アドバイス",
    text: "iDeCo・NISA・投資信託など、長期分散投資を基本としたポートフォリオ構築をご提案。リスク許容度に応じた運用戦略。",
  },
  {
    icon: "⛳",
    title: "法人リスクマネジメント",
    text: "経営者保険・福利厚生プラン・退職金制度の設計。企業の成長段階に合わせた最適なリスク対策をご提案します。",
  },
  {
    icon: "✍",
    title: "セミナー・講演",
    text: "企業研修、金融リテラシー向上セミナー、相続対策セミナーなど。わかりやすく実践的な内容でお届けします。",
  },
];

const steps = [
  {
    num: 1,
    title: "初回ヒアリング（無料）",
    text: "現在のご状況、ご要望、ご不安な点をじっくりお伺いします。お気軽にお話しください。",
  },
  {
    num: 2,
    title: "分析・プランニング",
    text: "ヒアリング内容をもとに、ライフプラン分析と最適なプランを設計します。",
  },
  {
    num: 3,
    title: "ご提案・比較検討",
    text: "複数の選択肢をわかりやすくご説明。メリット・デメリットを明確にし、納得いただけるまでご検討いただきます。",
  },
  {
    num: 4,
    title: "実行サポート",
    text: "お申込み手続きから契約完了まで、すべてのプロセスをサポートいたします。",
  },
  {
    num: 5,
    title: "定期フォローアップ",
    text: "年1回以上の定期面談で、ライフステージの変化に応じた見直しをご提案。長期的な安心をお届けします。",
  },
];

export default function ServicesPage() {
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
              Services
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              サービス内容
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-white border border-[var(--color-border)] rounded-md p-8 transition-shadow hover:shadow-md relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  <div className="w-12 h-12 flex items-center justify-center bg-[rgba(26,54,93,0.06)] rounded-lg mb-5 text-xl">
                    {service.icon}
                  </div>
                  <h3 className="text-base font-semibold text-[var(--color-primary)] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                    {service.text}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-[var(--color-bg-alt)]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader label="Process" title="ご相談の流れ" />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-6 bottom-6 w-px bg-[var(--color-border)]" />

            <div className="flex flex-col">
              {steps.map((step, i) => (
                <FadeIn key={step.num} delay={i * 0.1}>
                  <div className="flex gap-6 py-6 relative">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 min-w-[48px] flex items-center justify-center bg-white border-2 border-[var(--color-accent)] rounded-full font-serif text-base font-semibold text-[var(--color-accent)] z-10"
                    >
                      {step.num}
                    </motion.div>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--color-primary)] mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
