import { motion } from "framer-motion";
import { MessageCircle, MapPin, Sparkles } from "lucide-react";
import siteConfig, { getWhatsappLink } from "../siteConfig";
import Flourish from "./Flourish";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-32 pb-20 md:pt-44 md:pb-28"
    >
      <div
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blush/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold-light/30 blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="absolute top-20 right-[8%] w-24 h-24 text-gold/30 hidden md:block"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="49" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-right order-2 lg:order-1">
          <motion.div
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-blush-light text-wine-deep text-xs font-medium px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles size={13} />
            هوية جديدة… تجربة تسوّق مختلفة
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.12}
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.25] text-wine-deep mb-6"
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={0.24}
            variants={fadeUp}
            className="text-base md:text-lg text-charcoal/70 max-w-md mx-auto lg:mx-0 mb-4 leading-loose"
          >
            في {siteConfig.shopName}، كل قطعة اختيرت بعناية لتكون امتدادًا
            لذوقك؛ إكسسوارات وهدايا نسائية تجمع بين الأناقة البسيطة والجودة
            التي تدوم.
          </motion.p>

          <motion.div initial="hidden" animate="show" custom={0.3} variants={fadeUp}>
            <Flourish align="center" />
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            custom={0.4}
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href={getWhatsappLink(`مرحبًا، وصلت لموقع ${siteConfig.shopName} وأريد الاستفسار عن منتجاتكم`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-wine text-cream px-8 py-3.5 rounded-full font-medium shadow-[var(--shadow-soft)] hover:bg-wine-deep hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={18} />
              تواصل معنا عبر واتساب
            </a>
            <a
              href={siteConfig.googleMapsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-wine/30 text-wine-deep px-8 py-3.5 rounded-full font-medium hover:bg-blush-light transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <MapPin size={18} />
              موقعنا على الخريطة
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2"
        >
          <div className="relative mx-auto max-w-md">
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[2.5rem] overflow-hidden shadow-[var(--shadow-soft)] aspect-[4/5]"
            >
              <img
                src="https://images.unsplash.com/photo-1757366462755-af5e594bd036?auto=format&fit=crop&w=1000&q=80"
                alt="واجهة عرض داخل محل لُمى بوتيك تُظهر إكسسوارات نسائية أنيقة"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/30 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute -bottom-6 -left-6 bg-cream rounded-2xl shadow-[var(--shadow-card)] px-5 py-4 flex items-center gap-3 max-w-[220px]"
            >
              <span className="w-10 h-10 rounded-full bg-blush-light flex items-center justify-center shrink-0">
                <Sparkles size={18} className="text-gold" />
              </span>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                قطع مُنتقاة بعناية لكل مناسبة
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}