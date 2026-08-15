// ============================================================
// إعدادات المحل — عدّل البيانات هنا فقط وستنعكس على الموقع كله
// ============================================================
const siteConfig = {
  shopName: "لُمى بوتيك",
  shopNameEn: "Luma Boutique",
  tagline: "لمسة مختلفة… تخلي كل اختيار له معنى",

  whatsappNumber: "201*********", // بدون + أو مسافات، يُستخدم في رابط واتساب
  whatsappDisplay: "+20 1** *** ****",
  phoneDisplay: "+20 1** *** ****",
  phoneHref: "tel:+201*********",

address: "بني سويف، مصر",
addressDetails: "بياض العرب، بني سويف",

  workingHours: [
    { day: "السبت – الخميس", time: "١٠ صباحًا – ١٠ مساءً" },
    { day: "الجمعة", time: "٢ ظهرًا – ١١ مساءً" },
  ],

  // ضع رابط خرائط جوجل الحقيقي لمحلك هنا (اضغط "مشاركة" في تطبيق الخرائط وانسخ الرابط)
  googleMapsLink: "https://maps.app.goo.gl/MC9K94zi7Ja5aAZ78",
  // رابط التضمين (Embed) — من خرائط جوجل: مشاركة > تضمين خريطة > انسخ رابط src
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d453.5122080567638!2d31.116448991595163!3d29.03254310319982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1z2KfZg9iz2LPZiNin2LHYp9iqINin2YTZhdmG2YrYpw!5e1!3m2!1sen!2seg!4v1786785679308!5m2!1sen!2seg" ,

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
};

export function getWhatsappLink(message) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export default siteConfig;