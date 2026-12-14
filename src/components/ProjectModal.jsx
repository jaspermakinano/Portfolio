import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  const { title, description, tags, github, demo } = project;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md bg-white p-6 dark:bg-gray-800"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2">{description}</p>
        <p className="mt-2 text-sm">Tech: {tags.join(", ")}</p>
        <div className="mt-4 flex gap-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              GitHub
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Live demo
            </a>
          )}
        </div>
        <button onClick={onClose} className="mt-6 border px-3 py-1">
          Close
        </button>
      </div>
    </div>
  );
}
