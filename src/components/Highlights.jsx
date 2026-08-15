import { motion } from "framer-motion";
import { Gem, Gift, ShoppingBag, FlaskConical, ArrowLeft } from "lucide-react";
import { getWhatsappLink } from "../siteConfig";
import Flourish from "./Flourish";

const categories = [
  {
    icon: Gem,
    title: "إكسسوارات",
    desc: "خواتم، أساور، وقلادات تُكمل إطلالتك اليومية",
    tone: "from-wine to-wine-light",
  },
  {
    icon: Gift,
    title: "هدايا",
    desc: "تغليف أنيق لكل مناسبة تستحق الاحتفاء بها",
    tone: "from-gold to-gold-light",
  },
  {
    icon: ShoppingBag,
    title: "شنط",
    desc: "شنط يد عملية بلمسة عصرية تناسب كل يوم",
    tone: "from-wine-deep to-wine",
  },
  {
    icon: FlaskConical,
    title: "عطور",
    desc: "روائح مختارة تترك أثرًا لا يُنسى",
    tone: "from-blush to-gold-light",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 md:py-32 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-gold font-medium uppercase mb-3">
            منتجاتنا
          </p>
          <div className="flex justify-center mb-5">
            <Flourish />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-wine-deep mb-4">
            فئات مختارة لكل ذوق
          </h2>
          <p className="text-charcoal/60 max-w-lg mx-auto leading-relaxed">
            نظرة سريعة على عالم لُمى بوتيك — تواصلي معنا واتساب لمشاهدة
            المجموعة الكاملة وآخر الوصولات.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2rem] overflow-hidden mb-14 shadow-[var(--shadow-soft)] h-56 md:h-72"
        >
          <img
            src="https://images.unsplash.com/photo-1666621630026-862eea07236c?auto=format&fit=crop&w=1600&q=80"
            alt="عطر أنيق ضمن تشكيلة لُمى بوتيك"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-wine-deep/70 via-wine-deep/10 to-transparent" />
          <div className="absolute inset-y-0 right-0 flex flex-col justify-center px-8 md:px-12 max-w-sm text-cream">
            <span className="text-xs tracking-widest text-gold-light mb-2">
              وصل حديثًا
            </span>
            <h3 className="font-display text-2xl md:text-3xl mb-2">
              مجموعة العطور الجديدة
            </h3>
            <p className="text-cream/80 text-sm leading-relaxed">
              روائح فاخرة بأسعار في متناول اليد
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <motion.div
              key={c.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              custom={i}
              className="group relative rounded-2xl overflow-hidden bg-cream border border-blush/60 hover:shadow-[var(--shadow-card)] hover:-translate-y-2 transition-all duration-400"
            >
              <div
                className={`h-28 bg-gradient-to-br ${c.tone} flex items-center justify-center relative overflow-hidden`}
              >
                <c.icon
                  size={40}
                  className="text-cream/95 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
              </div>
              <div className="p-5 text-right">
                <h3 className="font-medium text-wine-deep mb-1.5">{c.title}</h3>
                <p className="text-xs text-charcoal/60 leading-relaxed mb-3">
                  {c.desc}
                </p>
                <a
                  href={getWhatsappLink(`مرحبًا، أريد أشوف تشكيلة ${c.title} المتوفرة`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-wine hover:text-wine-deep transition-colors"
                >
                  اسأل عن المتوفر
                  <ArrowLeft size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}