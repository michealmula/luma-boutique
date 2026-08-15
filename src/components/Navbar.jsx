import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import siteConfig, { getWhatsappLink } from "../siteConfig";

const links = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "منتجاتنا", href: "#highlights" },
  { label: "لماذا نحن", href: "#why-us" },
  { label: "موقعنا", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[var(--shadow-soft)] py-2"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <span className="relative w-11 h-11 rounded-full bg-wine flex items-center justify-center shrink-0 ring-1 ring-gold/40 transition-transform duration-500 group-hover:rotate-[12deg]">
            <span className="font-display text-gold-light text-xl leading-none">
              ل
            </span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xl md:text-2xl text-wine-deep">
              {siteConfig.shopName}
            </span>
            <span className="hidden md:block text-[11px] tracking-widest text-charcoal/50">
              LUMA BOUTIQUE
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[15px] text-charcoal/80 hover:text-wine transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:right-0 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={getWhatsappLink(`مرحبًا، أريد الاستفسار عن ${siteConfig.shopName}`)}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-wine text-cream px-6 py-2.5 rounded-full text-sm font-medium shadow-[var(--shadow-card)] hover:bg-wine-deep hover:-translate-y-0.5 transition-all duration-300"
        >
          <MessageCircle size={16} />
          تواصل معنا
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden text-wine-deep p-2"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-cream border-t border-blush mt-2"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="py-3 text-charcoal/80 border-b border-blush/70 last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={getWhatsappLink(`مرحبًا، أريد الاستفسار عن ${siteConfig.shopName}`)}
                target="_blank"
                rel="noreferrer"
                onClick={handleNavClick}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-wine text-cream px-6 py-3 rounded-full text-sm font-medium"
              >
                <MessageCircle size={16} />
                تواصل معنا عبر واتساب
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}