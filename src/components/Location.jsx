import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import siteConfig, { getWhatsappLink } from "../siteConfig";
import Flourish from "./Flourish";

export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-gold font-medium uppercase mb-3">
            زورينا
          </p>
          <div className="flex justify-center mb-5">
            <Flourish />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-wine-deep">
            وين نلاقيكِ
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 rounded-[2rem] overflow-hidden shadow-[var(--shadow-soft)] min-h-[320px] relative"
          >
            <iframe
              title="موقع لُمى بوتيك على خرائط جوجل"
              src={siteConfig.googleMapsEmbed}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2 bg-ivory rounded-[2rem] p-8 md:p-10 flex flex-col justify-center shadow-[var(--shadow-card)]"
          >
            <div className="flex items-start gap-4 mb-6">
              <span className="w-11 h-11 rounded-full bg-blush-light flex items-center justify-center shrink-0">
                <MapPin size={19} className="text-wine" />
              </span>
              <div>
                <h3 className="font-medium text-wine-deep mb-1">العنوان</h3>
                <p className="text-sm text-charcoal/65 leading-relaxed">
                  {siteConfig.addressDetails}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <span className="w-11 h-11 rounded-full bg-blush-light flex items-center justify-center shrink-0">
                <Clock size={19} className="text-wine" />
              </span>
              <div>
                <h3 className="font-medium text-wine-deep mb-1">مواعيد العمل</h3>
                {siteConfig.workingHours.map((h) => (
                  <p key={h.day} className="text-sm text-charcoal/65 leading-relaxed">
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4 mb-8">
              <span className="w-11 h-11 rounded-full bg-blush-light flex items-center justify-center shrink-0">
                <Phone size={19} className="text-wine" />
              </span>
              <div>
                <h3 className="font-medium text-wine-deep mb-1">الهاتف</h3>
                <a
                  href={siteConfig.phoneHref}
                  className="text-sm text-charcoal/65 hover:text-wine transition-colors"
                  dir="ltr"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsappLink("مرحبًا، أريد أعرف تفاصيل الوصول للمحل")}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-wine text-cream px-5 py-3 rounded-full text-sm font-medium hover:bg-wine-deep transition-colors"
              >
                <MessageCircle size={16} />
                واتساب
              </a>
              <a
                href={siteConfig.googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 border border-wine/30 text-wine-deep px-5 py-3 rounded-full text-sm font-medium hover:bg-blush-light transition-colors"
              >
                <MapPin size={16} />
                افتح الخريطة
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}