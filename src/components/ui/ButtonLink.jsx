// components/ui/ButtonLink.jsx
export default function ButtonLink({ href, children, variant = "primary" }) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-3 font-semibold transition";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline:
      "border border-blue-200 text-blue-700 hover:bg-blue-50 " +
      "dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800",
    ghost:
      "text-gray-700 hover:bg-gray-50 border " +
      "dark:text-slate-200 dark:hover:bg-slate-800 dark:border-slate-700",
  };
  return (
    <a href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </a>
  );
}
