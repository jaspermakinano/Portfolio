import { useEffect, useState } from "react";
import Navbar from "./components/NavBar.jsx";
import Intro from "./components/Intro.jsx";
import Skills from "./components/Skill.jsx";
import Project from "./components/Projects.jsx";

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-mist-900 dark:text-gray-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Intro />
        <Skills />
        <Project />
        {/*
        
        
        <GitHubRepo />
         */}
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
