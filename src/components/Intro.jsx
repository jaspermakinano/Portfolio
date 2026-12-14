import { profileData, socialLinks } from "../data/portfolioData.jsx";

function Intro() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-1 lg:gap-16 lg:py-32 dark:bg-mist-900">
        <div>
          <p className="m sr-only m-auto mb-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-amber-800 md:not-sr-only dark:text-amber-300">
            <span className="size-2 rounded-2xl bg-amber-500" />
            {profileData.role}
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-950 sm:text-6xl lg:text-7xl dark:text-white">
            Hello, I'm{" "}
            <span className="text-amber-600 dark:text-amber-400">
              {profileData.name.split(" ")[0]}{" "}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600 sm:text-xl dark:text-gray-300">
            {profileData.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mist-950 px-6 py-3 font-semibold text-white hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 dark:bg-amber-400 dark:text-gray-950 dark:hover:bg-amber-300"
            >
              View my work
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:border-amber-600 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 dark:border-gray-600 dark:text-gray-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Intro;
