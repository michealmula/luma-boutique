// عنصر بصري متكرر (Signature) — خط ذهبي منحني يشبه غصنًا رفيعًا
// يُستخدم أسفل كل عنوان فرعي (Eyebrow) في الموقع لربط الأقسام بهوية واحدة
export default function Flourish({ align = "center" }) {
  return (
    <div
      className={`flourish ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 12" fill="none">
        <path
          d="M2 6C14 -2 20 14 32 6C44 -2 50 14 62 6"
          stroke="var(--color-gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="6" r="2.2" fill="var(--color-gold)" />
      </svg>
    </div>
  );
}