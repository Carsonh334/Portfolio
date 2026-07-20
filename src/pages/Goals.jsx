import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";

export default function Goals() {
  return (
    <div>
      <SectionHeader
        eyebrow="Goals"
        title="What I am working toward"
        intro="Long-term goals broken down into actionable steps. I am focused on building a strong foundation in software engineering and personal growth."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Career
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700 marker:text-slate-400 dark:text-slate-300 dark:marker:text-slate-500">
            <li>Become a confident full-stack developer</li>
            <li>Contribute to accessibility and open-source projects</li>
            <li>Ship software used in the real world</li>
            <li>Improve communication through technical writing</li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Personal
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700 marker:text-slate-400 dark:text-slate-300 dark:marker:text-slate-500">
            <li>Build discipline with consistent routines</li>
            <li>Bias toward intentional action</li>
            <li>Practice emotional self-awareness</li>
            <li>Take on leadership opportunities</li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Technical
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700 marker:text-slate-400 dark:text-slate-300 dark:marker:text-slate-500">
            <li>Strengthen Python, JavaScript, TypeScript, and Java</li>
            <li>Learn more systems concepts with C and C++</li>
            <li>Go deeper on cloud tools such as Azure and AWS</li>
            <li>Strengthen data structures and algorithms</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
