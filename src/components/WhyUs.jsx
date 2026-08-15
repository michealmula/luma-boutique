import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Wallet, Zap } from "lucide-react";
import Flourish from "./Flourish";

const items = [
  {
    icon: ShieldCheck,
    title: "جودة مضمونة",
    text: "نختبر كل قطعة قبل عرضها لضمان جودة تدوم معك طويلًا.",
  },
  {
    icon: Sparkles,
    title: "اختيارات مميزة",
    text: "تشكيلة محدودة ومنتقاة بعناية، بعيدًا عن التكرار.",
  },
  {
    icon: Wallet,
    title: "أسعار مناسبة",
    text: "أناقة بلا مبالغة في السعر، تناسب ميزانيتك.",
  },
  {
    icon: Zap,
    title: "خدمة سريعة",
    text: "رد سريع على واتساب ومساعدة فورية في اختيارك.",
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-wine-deep relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-gold-light font-medium uppercase mb-3">
            لماذا تختارين لُمى
          </p>
          <div className="flex justify-center mb-5 opacity-80">
            <Flourish />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-cream">
            تجربة تسوّق تستحقينها
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((it) => (
            <motion.div
              key={it.title}
              variants={item}
              className="text-center px-4 py-8 rounded-2xl border border-cream/10 hover:border-gold/40 hover:bg-cream/5 transition-all duration-400"
            >
              <span className="inline-flex w-14 h-14 rounded-full bg-cream/10 items-center justify-center mb-4 ring-1 ring-gold/30">
                <it.icon size={22} className="text-gold-light" />
              </span>
              <h3 className="font-medium text-cream mb-2">{it.title}</h3>
              <p className="text-xs text-cream/60 leading-relaxed">{it.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}