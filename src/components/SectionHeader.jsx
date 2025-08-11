// components/SectionHeader.jsx
export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}) {
  return (
    <header
      className={`mb-10 ${
        align === "center" ? "text-center mx-auto max-w-3xl" : ""
      }`}
    >
      {eyebrow && (
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs
                     text-blue-700 border-blue-200 bg-blue-50
                     dark:text-blue-300 dark:border-slate-700 dark:bg-slate-800/60"
        >
          {eyebrow}
        </div>
      )}

      {title && (
        <h2
          className="mt-4 text-3xl md:text-5xl font-bold tracking-tight
                       text-gray-900 dark:text-slate-100"
        >
          {title}
        </h2>
      )}

      {intro && (
        <p className="mt-4 text-lg text-gray-700 dark:text-slate-300">
          {intro}
        </p>
      )}
    </header>
  );
}
