import { skills } from "../data/portfolioData.jsx";

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-16">
      <h2 className="text-3xl font-bold">Skills</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map(({ id, name }) => (
          <li
            key={id}
            className="cursor-pointer rounded-full border px-3 py-1 transition-colors hover:bg-amber-600 hover:text-white dark:border-gray-700 dark:hover:bg-amber-400 dark:hover:text-gray-950"
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
