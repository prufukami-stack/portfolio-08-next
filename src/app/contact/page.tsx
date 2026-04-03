"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

const contactInfo = [
  { icon: "☎", label: "Phone", text: "03-XXXX-XXXX" },
  { icon: "✉", label: "Email", text: "info@example.com" },
  { icon: "⏱", label: "Hours", text: "平日 9:00 - 18:00（土日祝 応相談）" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSubmitted(false), 3000);
  }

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
              Contact
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              お問い合わせ
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Info */}
            <FadeIn>
              <div>
                <SectionHeader label="Get in Touch" title="お気軽にご連絡ください" />
                <p className="text-[var(--color-text-light)] text-[0.9rem] mb-8 leading-relaxed">
                  初回のご相談は無料です。保険の見直し、資産形成、相続対策など、お気軽にご相談ください。オンライン面談にも対応しております。
                </p>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 min-w-[40px] flex items-center justify-center bg-[rgba(26,54,93,0.06)] border border-[var(--color-border)] rounded-md text-base">
                        {item.icon}
                      </div>
                      <div>
                        <span className="block text-[0.7rem] tracking-[0.1em] uppercase text-[var(--color-text-light)]">
                          {item.label}
                        </span>
                        <span className="text-[0.9rem] text-[var(--color-text)]">
                          {item.text}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.15}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="name"
                    className="text-xs tracking-wide text-[var(--color-text-light)] font-medium"
                  >
                    お名前
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="山田 太郎"
                    className="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded px-4 py-3 text-[0.9rem] outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="email"
                    className="text-xs tracking-wide text-[var(--color-text-light)] font-medium"
                  >
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@email.com"
                    className="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded px-4 py-3 text-[0.9rem] outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="message"
                    className="text-xs tracking-wide text-[var(--color-text-light)] font-medium"
                  >
                    ご相談内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="ご相談内容をお書きください"
                    className="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded px-4 py-3 text-[0.9rem] outline-none focus:border-[var(--color-accent)] transition-colors resize-y min-h-[150px]"
                  />
                </div>
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="self-start inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] text-white rounded font-semibold text-sm tracking-wide transition-colors cursor-pointer"
                >
                  送信する &rarr;
                </motion.button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-green-600 font-medium"
                  >
                    お問い合わせありがとうございます。内容を確認の上、ご連絡いたします。
                  </motion.p>
                )}
              </form>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
