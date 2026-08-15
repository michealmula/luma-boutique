import { motion } from "framer-motion";
import { Gem, HeartHandshake, Sparkle } from "lucide-react";
import siteConfig from "../siteConfig";
import Flourish from "./Flourish";

const points = [
  {
    icon: Gem,
    title: "اختيار دقيق",
    text: "كل قطعة تمر باختيار دقيق قبل أن تصل إليكِ، فلا مكان للعادي في مجموعاتنا.",
  },
  {
    icon: HeartHandshake,
    title: "قريبون منكِ",
    text: "نستمع لذوقك ونساعدك تختارين الهدية أو القطعة الأنسب لمناسبتك.",
  },
  {
    icon: Sparkle,
    title: "لمسة عصرية",
    text: "تصاميم تواكب الموضة بروح راقية بعيدة عن الصخب والمبالغة.",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-soft)] aspect-[5/4]">
            <img
              src="https://images.unsplash.com/photo-1758995115867-4ef47c98824e?auto=format&fit=crop&w=1200&q=80"
              alt="مجموعة من الحُلي الذهبية المعروضة بعناية في لُمى بوتيك"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-2xl bg-blush-light -z-10 hidden md:block" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-gold-light/40 -z-10 hidden md:block" />
        </motion.div>

        <div className="order-1 lg:order-2 text-center lg:text-right">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-sm tracking-widest text-gold font-medium uppercase mb-3"
          >
            من نحن
          </motion.p>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeIn} className="mb-5 flex justify-center lg:justify-start">
            <Flourish align="start" />
          </motion.div>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn}
            custom={0.1}
            className="font-display text-3xl md:text-4xl text-wine-deep leading-[1.4] mb-5"
          >
            {siteConfig.shopName}… حيث يُصبح كل تفصيل له قيمة
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn}
            custom={0.18}
            className="text-charcoal/70 leading-loose mb-10 max-w-lg mx-auto lg:mx-0"
          >
            بدأنا بفكرة بسيطة: تسوّق يشبهكِ. مساحة صغيرة تجمع الإكسسوارات
            والهدايا والقطع المميزة، بجودة نثق بها وأسعار تليق بميزانيتك،
            وخدمة تشعرك بالاهتمام من أول رسالة.
          </motion.p>

          <div className="grid sm:grid-cols-3 gap-4">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeIn}
                custom={0.25 + i * 0.1}
                className="bg-ivory rounded-2xl p-5 text-right border border-blush/60 hover:border-gold/50 hover:-translate-y-1.5 transition-all duration-300"
              >
                <span className="inline-flex w-10 h-10 rounded-full bg-blush-light items-center justify-center mb-3">
                  <p.icon size={18} className="text-wine" />
                </span>
                <h3 className="font-medium text-wine-deep mb-1.5">{p.title}</h3>
                <p className="text-xs text-charcoal/60 leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}