export default function ProjectCard({ project, onOpen }) {
  const { title, description, category, tags } = project;

  return (
    <article className="border p-4 dark:border-gray-700">
      <p className="text-sm">{category}</p>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1">{description}</p>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm">
        {tags.map((tag) => (
          <li key={tag} className="border px-2">
            {tag}
          </li>
        ))}
      </ul>
      <button
        onClick={() => onOpen(project)}
        className="mt-3 underline hover:font-bold"
      >
        View details
      </button>
    </article>
  );
}
