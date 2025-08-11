// components/Section.jsx
export default function Section({ id, children, bg = "plain" }) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 ${
        bg === "grid" ? "overflow-hidden" : ""
      }`}
    >
      {bg === "grid" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,64,175,0.06),transparent_60%)]"
        />
      )}
      <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
        {children}
      </div>
    </section>
  );
}
