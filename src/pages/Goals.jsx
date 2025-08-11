import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";

export default function Goals() {
  return (
    <div>
      <SectionHeader
        eyebrow="Goals"
        title="What I’m working toward"
        intro="Long-term goals broken down into actionable steps. I’m focused on building a strong foundation in software engineering and personal growth."
      />

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Career
          </h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 dark:text-slate-300 space-y-1 marker:text-slate-400 dark:marker:text-slate-500">
            <li>Become a confident full-stack developer</li>
            <li>Contribute to accessibility/open-source projects</li>
            <li>Ship software used in the real world</li>
            <li>Improve communication via technical writing</li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Personal
          </h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 dark:text-slate-300 space-y-1 marker:text-slate-400 dark:marker:text-slate-500">
            <li>Build discipline with consistent routines</li>
            <li>Bias toward intentional action over passivity</li>
            <li>Practice emotional self-awareness</li>
            <li>Take on leadership opportunities</li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Technical
          </h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 dark:text-slate-300 space-y-1 marker:text-slate-400 dark:marker:text-slate-500">
            <li>Master Python, JS/TS, and a Java backend</li>
            <li>Learn systems with C/C++ and embedded</li>
            <li>Go deeper on Azure/AWS</li>
            <li>Strengthen DSA & problem-solving</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
