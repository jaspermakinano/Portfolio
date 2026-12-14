import { useState, useMemo } from "react";
import { projects } from "../data/portfolioData.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null); // project shown in modal

  // Interactive feature #1: filter + search
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl scroll-mt-16 px-4 py-16"
    >
      <h2 className="text-2xl font-bold">Projects</h2>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`dark: border px-3 py-1 hover:bg-amber-600 hover:text-white dark:hover:bg-amber-400 ${category === c ? "font-bold underline" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title or tag"
          className="border p-2 sm:ml-auto dark:bg-gray-800"
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={setSelected}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-6">No projects match your search.</p>
      )}

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
