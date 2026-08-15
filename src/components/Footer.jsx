import { Phone, MapPin } from "lucide-react";
import siteConfig from "../siteConfig";

const year = new Date().getFullYear();

// أيقونات بسيطة لمواقع التواصل (lucide-react لم يعد يضم أيقونات العلامات التجارية)
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 21v-7.6h2.6l.4-3h-3v-1.9c0-.9.25-1.5 1.55-1.5H16.6V4.3c-.28-.04-1.25-.12-2.37-.12-2.35 0-3.95 1.4-3.95 4V10.4H7.6v3h2.68V21h3.22z" />
  </svg>
);
const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M14.5 3c.4 2 1.9 3.6 4 3.9v2.6c-1.5 0-2.9-.5-4-1.3v6.4a5.4 5.4 0 1 1-4.6-5.3v2.7a2.7 2.7 0 1 0 2 2.6V3h2.6z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-wine-deep text-cream/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center ring-1 ring-gold/30">
                <span className="font-display text-gold-light text-lg">
                  ل
                </span>
              </span>
              <span className="font-display text-xl text-cream">
                {siteConfig.shopName}
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              إكسسوارات وهدايا نسائية بلمسة عصرية راقية، مختارة بعناية لتكون
              امتدادًا لذوقك.
            </p>
          </div>

          <div>
            <h4 className="text-cream font-medium mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-gold-light" />
                <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-gold-light" />
                {siteConfig.address}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-medium mb-4">تابعونا</h4>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-wine-deep transition-colors"
              >
                <InstagramIcon width={17} height={17} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-wine-deep transition-colors"
              >
                <FacebookIcon width={17} height={17} />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-wine-deep transition-colors"
              >
                <TikTokIcon width={17} height={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
          © {year} {siteConfig.shopName}. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}