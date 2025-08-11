// components/Footer.jsx
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-12 border-t border-slate-200/60 dark:border-slate-800
                 bg-white/80 dark:bg-slate-900/80 backdrop-blur
                 supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-slate-900/60"
    >
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm flex flex-col items-center gap-3 text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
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
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:carsonhom@icloud.com"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Email
          </a>
          <span className="text-gray-300 dark:text-slate-600">•</span>
          <a
            href="/Carson_Hom_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Resume
          </a>
          <span className="text-gray-300 dark:text-slate-600">•</span>
          <a
            href="https://github.com/Carsonh334"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            GitHub
          </a>
          <span className="text-gray-300 dark:text-slate-600">•</span>
          <a
            href="https://linkedin.com/in/carson-hom"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
        </nav>

        <p className="text-center">© {year} Carson Hom. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
