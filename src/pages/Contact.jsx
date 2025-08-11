import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";
import ButtonLink from "../components/ui/ButtonLink";

export default function Contact() {
  return (
    <div className="text-center">
      <SectionHeader
        eyebrow="Contact"
        title="Connect with me"
        intro="I’m open to Winter & Summer 2026 internships, and always happy to chat."
      />

      <div className="mt-10 max-w-2xl mx-auto">
        <Card>
          <div className="flex flex-col items-center gap-4">
            <ButtonLink href="mailto:carsonhom@icloud.com">Email me</ButtonLink>

            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
              <a
                href="https://github.com/Carsonh334"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                GitHub
              </a>
              <span className="text-gray-300 dark:text-slate-600">•</span>
              <a
                href="https://linkedin.com/in/carson-hom"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                LinkedIn
              </a>
              <span className="text-gray-300 dark:text-slate-600">•</span>
              <a
                href="/Carson_Hom_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Resume
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
