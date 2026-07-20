import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";
import ButtonLink from "../components/ui/ButtonLink";

export default function Contact() {
  return (
    <div className="text-center">
      <SectionHeader
        eyebrow="Contact"
        title="Connect with me"
        intro="I am open to 2026 co-op and internship opportunities in software engineering, full-stack development, and technical roles where I can keep learning while contributing to real products."
      />

      <div className="mt-10 max-w-2xl mx-auto">
        <Card>
          <div className="flex flex-col items-center gap-5">
            <ButtonLink href="mailto:carsonhom@icloud.com">Email me</ButtonLink>

            <div className="flex flex-wrap items-center justify-center gap-4 text-gray-600 dark:text-gray-300">
              <a
                href="https://github.com/Carsonh334"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-700 dark:hover:text-blue-300"
              >
                GitHub
              </a>
              <span className="text-gray-300 dark:text-slate-600">|</span>
              <a
                href="https://linkedin.com/in/carson-hom"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-700 dark:hover:text-blue-300"
              >
                LinkedIn
              </a>
              <span className="text-gray-300 dark:text-slate-600">|</span>
              <a
                href="/Carson_Hom_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-700 dark:hover:text-blue-300"
              >
                Resume
              </a>
            </div>

            <p className="max-w-xl text-sm text-gray-500 dark:text-slate-400">
              Contact information is limited to professional channels for
              privacy and assignment requirements.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
