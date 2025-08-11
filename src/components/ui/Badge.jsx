// components/ui/Badge.jsx
export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`rounded border px-2 py-1 text-xs
                  bg-gray-100 text-gray-700 border-transparent
                  dark:bg-slate-700/60 dark:text-slate-200 dark:border-slate-700
                  ${className}`}
    >
      {children}
    </span>
  );
}
