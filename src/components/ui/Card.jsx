export default function Card({ children, className = "" }) {
  return (
    <article
      className={`rounded-2xl border backdrop-blur p-6 shadow-sm
                  bg-white/80 dark:bg-slate-800/70
                  supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-slate-800/60
                  border-slate-200/60 dark:border-slate-700
                  ${className}`}
    >
      {children}
    </article>
  );
}
