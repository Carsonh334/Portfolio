function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-12 border-t border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-slate-900/60"
    >
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm flex flex-col items-center gap-3 text-gray-500 dark:text-gray-400">
        <a
          href="#home"
          className="inline-flex items-center gap-1 text-gray-600 transition hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300"
          aria-label="Back to top"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M12 19V5m0 0l-6 6m6-6l6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to top
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:carsonhom@icloud.com"
            className="transition hover:text-blue-700 dark:hover:text-blue-300"
          >
            Email
          </a>
          <span className="text-gray-300 dark:text-slate-600">|</span>
          <a
            href="/Carson_Hom_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-700 dark:hover:text-blue-300"
          >
            Resume
          </a>
          <span className="text-gray-300 dark:text-slate-600">|</span>
          <a
            href="https://github.com/Carsonh334"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-700 dark:hover:text-blue-300"
          >
            GitHub
          </a>
          <span className="text-gray-300 dark:text-slate-600">|</span>
          <a
            href="https://linkedin.com/in/carson-hom"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-700 dark:hover:text-blue-300"
          >
            LinkedIn
          </a>
        </nav>

        <p className="text-center">(c) {year} Carson Hom. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
