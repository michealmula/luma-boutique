import { motion } from "framer-motion";
import { MessageCircle, MapPin } from "lucide-react";
import siteConfig, { getWhatsappLink } from "../siteConfig";

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 bg-wine overflow-hidden">
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-wine-light/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-gold-light/20 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl mx-auto px-5 text-center"
      >
        <h2 className="font-display text-3xl md:text-5xl text-cream mb-5 leading-[1.4]">
          مستنيين زيارتك ❤️
        </h2>
        <p className="text-cream/75 mb-10 leading-loose max-w-xl mx-auto">
          سواء كنتِ تبحثين عن قطعة تُكمل إطلالتك أو هدية تُسعد شخصًا عزيزًا،{" "}
          {siteConfig.shopName} بانتظارك — تواصلي معنا أو مري علينا شخصيًا.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsappLink(`مرحبًا، أنا مهتمة بزيارة ${siteConfig.shopName}`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-cream text-wine-deep px-9 py-3.5 rounded-full font-medium shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <MessageCircle size={18} />
            تواصل معنا عبر واتساب
          </a>
          <a
            href={siteConfig.googleMapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-cream/40 text-cream px-9 py-3.5 rounded-full font-medium hover:bg-cream/10 transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <MapPin size={18} />
            افتحي الخريطة
          </a>
        </div>
      </motion.div>
    </section>
  );
}